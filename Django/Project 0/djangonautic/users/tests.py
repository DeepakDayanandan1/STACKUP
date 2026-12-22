from django.contrib.auth import get_user_model
from django.core.management import call_command
from django.test import TestCase, override_settings


@override_settings(DEBUG=True)
class UserApiTests(TestCase):
    def test_post_creates_user_and_returns_no_password(self):
        response = self.client.post(
            '/users/',
            data={
                'username': 'postman_demo',
                'email': 'postman.demo@example.test',
                'first_name': 'Postman',
                'last_name': 'Demo',
                'password': 'LocalDemoPass123!',
            },
            content_type='application/json',
        )

        self.assertEqual(response.status_code, 201)
        user_data = response.json()['user']
        self.assertEqual(user_data['username'], 'postman_demo')
        self.assertNotIn('password', user_data)
        user = get_user_model().objects.get(username='postman_demo')
        self.assertTrue(user.check_password('LocalDemoPass123!'))

        list_response = self.client.get('/users/')
        self.assertEqual(list_response.status_code, 200)
        self.assertIn('postman_demo', [
            user['username'] for user in list_response.json()['users']
        ])

    def test_post_rejects_duplicate_username(self):
        call_command('seed_users')

        response = self.client.post(
            '/users/',
            data={
                'username': 'tony_stark',
                'password': 'LocalDemoPass123!',
            },
            content_type='application/json',
        )

        self.assertEqual(response.status_code, 400)
        self.assertIn('username', response.json()['errors'])

    def test_seeded_users_are_listed_without_passwords(self):
        call_command('seed_users')

        response = self.client.get('/users/')

        self.assertEqual(response.status_code, 200)
        users = response.json()['users']
        self.assertEqual(len(users), 3)
        self.assertIn('tony_stark', [user['username'] for user in users])
        self.assertNotIn('password', users[0])

    def test_seeded_user_detail_and_missing_user(self):
        call_command('seed_users')
        user = get_user_model().objects.get(username='noah_chen')

        response = self.client.get(f'/users/{user.pk}/')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['user']['username'], 'noah_chen')
        self.assertNotIn('password', response.json()['user'])

        self.assertEqual(self.client.get('/users/999999/').status_code, 404)

    def test_seed_command_is_repeatable_and_hashes_passwords(self):
        call_command('seed_users')
        call_command('seed_users')

        User = get_user_model()
        seeded_usernames = ['tony_stark', 'noah_chen', 'maya_patel']
        self.assertEqual(
            User.objects.filter(username__in=seeded_usernames).count(),
            3,
        )
        user = User.objects.get(username='tony_stark')
        self.assertTrue(user.check_password('LocalDemoPass123!'))
        self.assertNotEqual(user.password, 'LocalDemoPass123!')

    @override_settings(DEBUG=False)
    def test_user_api_is_not_available_outside_debug_mode(self):
        self.assertEqual(self.client.get('/users/').status_code, 404)
