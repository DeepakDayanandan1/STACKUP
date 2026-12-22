from django.db import migrations


def add_sample_books(apps, schema_editor):
    # Seed sample records so the bookshelf has data after migrations are applied.
    Category = apps.get_model("books", "Category")
    Book = apps.get_model("books", "Book")
    db_alias = schema_editor.connection.alias

    story, _ = Category.objects.using(db_alias).get_or_create(name="Story")
    sample_books = [
        ("The Guide", "R. K. Narayan", 1958, story),
        ("Godan", "Munshi Premchand", 1936, story),
        ("Wings of Fire", "A. P. J. Abdul Kalam", 1999, None),
    ]

    for title, author, year, category in sample_books:
        Book.objects.using(db_alias).get_or_create(
            title=title,
            defaults={
                "author": author,
                "year": year,
                "category": category,
            },
        )


def remove_sample_books(apps, schema_editor):
    Book = apps.get_model("books", "Book")
    db_alias = schema_editor.connection.alias

    sample_books = [
        ("The Guide", "R. K. Narayan", 1958),
        ("Godan", "Munshi Premchand", 1936),
        ("Wings of Fire", "A. P. J. Abdul Kalam", 1999),
    ]

    for title, author, year in sample_books:
        Book.objects.using(db_alias).filter(
            title=title,
            author=author,
            year=year,
        ).delete()


class Migration(migrations.Migration):

    dependencies = [
        ("books", "0003_author"),
    ]

    operations = [
        migrations.RunPython(add_sample_books, remove_sample_books),
    ]
