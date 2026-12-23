from django.test import TestCase
from django.urls import reverse

from .models import Book, Category


class BookViewsTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        Book.objects.create(
            title="Test Guide",
            author="R. K. Narayan",
            year=1958,
        )
        Book.objects.create(
            title="Test Godan",
            author="Munshi Premchand",
            year=1936,
        )

    def test_book_list_uses_database_books(self):
        response = self.client.get(reverse("book_list"))

        self.assertContains(response, "Test Guide")
        self.assertContains(response, "Test Godan")

    def test_book_list_searches_titles_case_insensitively(self):
        response = self.client.get(reverse("book_list"), {"q": "guide"})

        self.assertContains(response, "Test Guide")
        self.assertNotContains(response, "Test Godan")

    def test_book_detail_uses_database_book(self):
        book = Book.objects.get(title="Test Guide")
        response = self.client.get(reverse("book_detail", args=[book.id]))

        self.assertContains(response, "TEST GUIDE")
        self.assertContains(response, "R. K. Narayan")

    def test_book_detail_returns_404_for_missing_book(self):
        response = self.client.get(reverse("book_detail", args=[999]))

        self.assertEqual(response.status_code, 404)

    def test_book_create_can_add_category_without_book_data(self):
        book_count = Book.objects.count()
        response = self.client.post(
            reverse("book_create"),
            {
                "form_type": "category",
                "name": "Science Fiction",
            },
        )

        self.assertRedirects(response, reverse("book_create"))
        self.assertTrue(Category.objects.filter(name="Science Fiction").exists())
        self.assertEqual(Book.objects.count(), book_count)

    def test_book_create_can_save_book_without_category_form_data(self):
        response = self.client.post(
            reverse("book_create"),
            {
                "form_type": "book",
                "title": "Independent Book",
                "author": "A. Writer",
                "year": "2025",
                "description": "A new book",
                "available": "on",
                "category": "",
            },
        )

        self.assertEqual(response.status_code, 302)
        self.assertTrue(Book.objects.filter(title="Independent Book").exists())
