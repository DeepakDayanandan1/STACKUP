# BookShelf changes

This file summarizes the BookShelf changes currently present in the project.

## Models and database

- `books/models.py` defines `Category`, `Author`, and `Book`.
- `Book` has a `pages` field with a default of `0` and an optional category.
- `Book.author` is still a text field; it is not linked to the `Author` model.
- Migrations in `books/migrations/` create the models, add the `pages` field,
  add `Author`, and seed example data. See [SEED_DATA.md](./books/SEED_DATA.md)
  for the sample records and migration details.

## Views and URLs

- `/books/` displays books from the database, ordered by title, and supports
  case-insensitive title search with the `q` query parameter.
- `/books/<id>/` displays a database book or returns a 404 if it does not exist.
- `/books/available/` displays available books, newest year first.
- The About page remains available.

## Templates and styling

- `books/templates/books/book_list.html` includes the search form and book list.
- `books/templates/books/book_detail.html` displays the category name or
  “No category”.
- `books/static/books/style.css` styles the search form, input, and button.

## Django admin

- `Category` and `Book` are registered in `books/admin.py`.
- The Book admin displays title, author, year, availability, and category; it
  also provides availability/category filters and title/author search.
- The `Author` model exists but is not currently registered in the admin.

## Verification

- `python manage.py test books` passed all four view tests.
