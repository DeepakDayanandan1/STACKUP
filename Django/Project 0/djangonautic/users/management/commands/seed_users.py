from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand


SAMPLE_USERS = [
    {
        'username': 'tony_stark',
        'email': 'tony.stark@example.test',
        'first_name': 'Tony',
        'last_name': 'Stark',
        'password': 'LocalDemoPass123!',
    },
    {
        'username': 'noah_chen',
        'email': 'noah.chen@example.test',
        'first_name': 'Noah',
        'last_name': 'Chen',
        'password': 'LocalDemoPass123!',
    },
    {
        'username': 'maya_patel',
        'email': 'maya.patel@example.test',
        'first_name': 'Maya',
        'last_name': 'Patel',
        'password': 'LocalDemoPass123!',
    },
]


class Command(BaseCommand):
    help = 'Create or refresh sample users for local testing.'

    def handle(self, *args, **options):
        User = get_user_model()
        created_count = 0

        for user_data in SAMPLE_USERS:
            username = user_data['username']
            user, created = User.objects.get_or_create(
                username=username,
                defaults={
                    'email': user_data['email'],
                    'first_name': user_data['first_name'],
                    'last_name': user_data['last_name'],
                },
            )

            user.email = user_data['email']
            user.first_name = user_data['first_name']
            user.last_name = user_data['last_name']
            user.set_password(user_data['password'])
            user.save()

            if created:
                created_count += 1

        self.stdout.write(
            self.style.SUCCESS(
                f'Seeded {len(SAMPLE_USERS)} sample users ({created_count} created).'
            )
        )
