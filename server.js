const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory storage: data resets when the server restarts
let products = [];
let nextId = 1;

// Returns a list of validation errors. With partial = true, missing fields are allowed.
function validate(body, partial = false) {
  const errors = [];
  const { name, price, description } = body;

  if (!partial || name !== undefined) {
    if (typeof name !== 'string' || !name.trim()) errors.push('name must be a non-empty string');
  }
  if (!partial || price !== undefined) {
    if (!Number.isFinite(price) || price < 0) errors.push('price must be a non-negative number');
  }
  if (description !== undefined && typeof description !== 'string') {
    errors.push('description must be a string');
  }
  return errors;
}

const findProduct = (id) => products.find((p) => p.id === Number(id));

// Create a product
app.post('/products', (req, res) => {
  const body = req.body || {};
  const errors = validate(body);
  if (errors.length) return res.status(400).json({ errors });

  const product = {
    id: nextId++,
    name: body.name.trim(),
    price: body.price,
    description: body.description || '',
  };
  products.push(product);
  res.status(201).json(product);
});

// Get all products
app.get('/products', (req, res) => {
  res.json(products);
});

// Get a product by ID
app.get('/products/:id', (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

// Update a product (only the fields sent are changed)
app.put('/products/:id', (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });

  const body = req.body || {};
  const errors = validate(body, true);
  if (errors.length) return res.status(400).json({ errors });

  const { name, price, description } = body;
  if (name !== undefined) product.name = name.trim();
  if (price !== undefined) product.price = price;
  if (description !== undefined) product.description = description;
  res.json(product);
});

// Delete a product
app.delete('/products/:id', (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });

  products = products.filter((p) => p !== product);
  res.status(204).send();
});

// Unknown routes
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

// Errors such as malformed JSON
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.status ? 'Invalid request body' : 'Server error' });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
