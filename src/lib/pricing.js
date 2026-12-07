// All money values are integers in cents to avoid floating point bugs.

const products = [
  { id: 1, name: 'Canvas Backpack', price: 3500 },
  { id: 2, name: 'Steel Water Bottle', price: 1800 },
  { id: 3, name: 'Notebook 3-pack', price: 1200 },
  { id: 4, name: 'Desk Lamp', price: 4900 },
];

const SHIPPING_FEE = 500;
const FREE_SHIPPING_THRESHOLD = 5000;

function calculateTotals(items) {
  let subtotal = 0;
  for (const { productId, quantity } of items) {
    const product = products.find((p) => p.id === productId);
    if (!product) throw new Error(`Unknown product ${productId}`);
    subtotal += product.price * quantity;
  }
  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  return { subtotal, shipping, total: subtotal + shipping };
}

module.exports = {
  products,
  calculateTotals,
  SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
};
