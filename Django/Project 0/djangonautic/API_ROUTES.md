# Product API routes

Product API base URL: `http://127.0.0.1:8000/api`
Users API base URL: `http://127.0.0.1:8000`

All write operations require `Content-Type: application/json`. Product responses use a JSON object; prices are returned as decimal strings to preserve precision.

## Routes

| Method | Route | Description | Success |
| --- | --- | --- | --- |
| `GET` | `/products/` | List products, ordered by ID | `200 OK` |
| `POST` | `/products/` | Create a product | `201 Created` |
| `GET` | `/products/{id}/` | Read one product | `200 OK` |
| `PUT` | `/products/{id}/` | Replace a product | `200 OK` |
| `PATCH` | `/products/{id}/` | Update supplied fields only | `200 OK` |
| `DELETE` | `/products/{id}/` | Delete a product | `200 OK` |

`PUT` requires `name` and `price`. Any omitted optional fields (`description`, `category`, and `stock`) are reset to their defaults. `PATCH` accepts one or more product fields and leaves all other fields unchanged.

## Product fields

| Field | Type | Required on create / PUT | Rules |
| --- | --- | --- | --- |
| `name` | string | Yes | Must not be blank; maximum 150 characters |
| `price` | decimal string or number | Yes | Non-negative; maximum 10 digits and 2 decimal places |
| `description` | string | No | Defaults to an empty string |
| `category` | string | No | Defaults to an empty string; maximum 100 characters |
| `stock` | integer | No | Non-negative; defaults to `0` |

The API adds read-only `id`, `created_at`, and `updated_at` values to each product.

## Example requests

Create:

```http
POST /api/products/
Content-Type: application/json
```

```json
{
  "name": "Travel Mug",
  "description": "Double-wall stainless-steel mug",
  "category": "Home",
  "price": "18.50",
  "stock": 15
}
```

Partial update:

```http
PATCH /api/products/1/
Content-Type: application/json
```

```json
{
  "stock": 12
}
```

## Response shapes

List:

```json
{
  "products": [
    {
      "id": 1,
      "name": "Travel Mug",
      "description": "Double-wall stainless-steel mug",
      "category": "Home",
      "price": "18.50",
      "stock": 15,
      "created_at": "2026-12-16T05:30:00+00:00",
      "updated_at": "2026-12-16T05:30:00+00:00"
    }
  ]
}
```

Single product responses wrap the product object in `product`. Invalid inputs return `400` with an `errors` object; malformed JSON also returns `400`. A non-JSON write request returns `415`. Missing product IDs return `404`.

## Seed data

Run `python manage.py migrate` and then `python manage.py seed_products` from the directory containing `manage.py` to prepare sample products. The seed command inserts or refreshes five sample products and does not delete products created through the API.

## Users API

These routes are enabled only while `DEBUG=True`. They expose non-superuser profiles; passwords and superuser records are never returned.

| Method | Route | Description | Success |
| --- | --- | --- | --- |
| `GET` | `/users/` | List non-superuser accounts | `200 OK` |
| `POST` | `/users/` | Create a regular user account | `201 Created` |
| `GET` | `/users/{id}/` | Read one non-superuser account | `200 OK` |

Create requests require JSON with `username` and `password`; `email`, `first_name`, and `last_name` are optional. Django validates the username and password, and duplicate usernames or invalid values return `400`. A successful create response uses `{"user": {...}}`.

List responses use `{"users": [...]}`; detail and create responses use `{"user": {...}}`. Each user includes `id`, `username`, `email`, `first_name`, `last_name`, `is_active`, and `date_joined`. Passwords are never returned. Unknown IDs return `404`.

Example create request:

```http
POST /users/
Content-Type: application/json
```

```json
{
  "username": "postman_demo",
  "email": "postman.demo@example.test",
  "first_name": "Postman",
  "last_name": "Demo",
  "password": "LocalDemoPass123!"
}
```

The create endpoint is unauthenticated for local Postman testing only. Do not expose it publicly without adding authentication and authorization.

Run `python manage.py seed_users` to create or refresh the three local sample accounts. Their shared test password is `LocalDemoPass123!`; the database stores a hash, and the API never returns it. This password is for local testing only.
