const express = require('express');
const path = require('path');
const { products, calculateTotals } = require('./src/lib/pricing');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const orders = new Map();
let nextOrderId = 1000;

function validateItems(items) {
  if (!Array.isArray(items) || items.length === 0) return 'Cart is empty';
  for (const item of items) {
    if (!products.some((p) => p.id === item.productId)) {
      return `Unknown product ${item.productId}`;
    }
    if (!Number.isInteger(item.quantity) || item.quantity < 1) {
      return 'Quantity must be a positive whole number';
    }
  }
  return null;
}

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.get('/api/products', (_req, res) => res.json(products));

app.post('/api/quote', (req, res) => {
  const { items } = req.body || {};
  const error = validateItems(items);
  if (error) return res.status(400).json({ error });
  res.json(calculateTotals(items));
});

app.post('/api/orders', (req, res) => {
  const { items } = req.body || {};
  const error = validateItems(items);
  if (error) return res.status(400).json({ error });

  const order = {
    id: nextOrderId++,
    items,
    ...calculateTotals(items),
    status: 'confirmed',
  };
  orders.set(order.id, order);
  res.status(201).json(order);
});

app.get('/api/orders/:id', (req, res) => {
  const order = orders.get(Number(req.params.id));
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

module.exports = app;

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Mini Shop running on http://localhost:${port}`));
}
