# Product API: changes and testing workflow

## What changed

- Added the `products` Django app and registered it with the project.
- Added a `Product` database model with a name, description, category, price, stock count, and created/updated timestamps.
- Added a `users` app with endpoints for listing, retrieving, and creating local test users.
- Added a database migration to create the products table.
- Added JSON endpoints for listing, creating, reading, replacing, partially updating, and deleting products.
- Added validation for JSON input, allowed fields, required values, non-negative prices, and non-negative integer stock.
- Registered products in Django admin.
- Added the `seed_products` management command, which creates or refreshes five sample products.
- Added the `seed_users` management command, which creates or refreshes three local test users and hashes their passwords.
- Added API and seed-command tests.
- Added an importable Postman collection with product CRUD and user list/detail requests.

## Local setup and run

Run these commands from the directory containing `manage.py`:

```powershell
python manage.py migrate
python manage.py seed_products
python manage.py seed_users
python manage.py runserver
```

The APIs are then available at `http://127.0.0.1:8000/api/products/` and `http://127.0.0.1:8000/users/`.

Both seed commands can be rerun safely. They update their named sample records and do not remove other records.

## Postman workflow

1. Import `../postman/collections/Products API.postman_collection.json` into Postman.
2. Keep the collection's `baseUrl` value as `http://127.0.0.1:8000`, or change it for a different local server.
3. Run **List products** to see the sample records from the product seed command.
4. Run **Create product**. Its test script saves the new product ID in the collection variable `productId`.
5. Run **Get product**, **Replace product (PUT)**, and **Update stock (PATCH)** to test read and update behavior.
6. Run **Delete product** last. It deletes the product saved by the create request, not the seeded records.
7. Run **List users**. Its test script saves the first seeded user's ID as `userId`.
8. Run **Get user** to retrieve that user. The response omits password data.
9. Run **Create user (POST)** to create a new test account. Its username includes a Postman-generated timestamp to avoid duplicate usernames on repeat runs.
10. Run **Get created user** to retrieve the account created by the previous request.

Every write request sends JSON. For manual Postman requests, select **Body → raw → JSON** and use `Content-Type: application/json`.

## Verification

Run the API tests and Django checks with:

```powershell
python manage.py test products users
python manage.py check
```

## Development-only security note

The product endpoints are intentionally unauthenticated and exempt from CSRF checks for local Postman testing. The users API can create accounts without authentication and is restricted to `DEBUG` mode; it returns only non-superuser profile fields and never returns passwords. This setup is for local testing, not public deployment. Add appropriate authentication, authorization, and production settings before exposing any endpoint beyond a trusted development environment.
