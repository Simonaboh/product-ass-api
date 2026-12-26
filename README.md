# Product CRUD API

A product CRUD API built with Express.js, using in-memory storage (data resets on restart).

## Setup
```bash
npm install
npm start
```
The server runs on http://localhost:3000.

## Endpoints
| Method | Route         | Action              | Success |
|--------|---------------|---------------------|---------|
| POST   | /products     | Create a product    | 201     |
| GET    | /products     | Get all products    | 200     |
| GET    | /products/:id | Get a product by ID | 200     |
| PUT    | /products/:id | Update a product    | 200     |
| DELETE | /products/:id | Delete a product    | 204     |

Invalid input returns 400 and an unknown ID returns 404.

## Product fields
- `name` (string, required)
- `price` (number, 0 or more, required)
- `description` (string, optional)

## Example requests (bash)
```bash
curl -X POST http://localhost:3000/products -H "Content-Type: application/json" -d '{"name":"Laptop","price":850}'
curl http://localhost:3000/products
curl http://localhost:3000/products/1
curl -X PUT http://localhost:3000/products/1 -H "Content-Type: application/json" -d '{"price":800}'
curl -X DELETE http://localhost:3000/products/1
```
