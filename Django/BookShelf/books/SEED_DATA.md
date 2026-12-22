# Sample bookshelf data

The sample records are added by
[`0004_add_sample_books.py`](./migrations/0004_add_sample_books.py) when the
`books` migrations are applied with `python manage.py migrate`.

That migration creates a `Story` category, then adds:

| Title | Author | Year | Category |
| --- | --- | ---: | --- |
| The Guide | R. K. Narayan | 1958 | Story |
| Godan | Munshi Premchand | 1936 | Story |
| Wings of Fire | A. P. J. Abdul Kalam | 1999 | None |

`Book.author` is currently a text field, so these author names are stored
directly on each book; the `Author` model is not used by these records.
`get_or_create` prevents duplicate sample books if a matching title is already
present. Reversing this migration removes the matching sample book rows; it
leaves the `Story` category in place.
