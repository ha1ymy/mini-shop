const state = {
  products: [],
  cart: new Map(), // productId -> quantity
  quote: { subtotal: 0, shipping: 0, total: 0 },
};

const money = (cents) => `$${(cents / 100).toFixed(2)}`;
const $ = (sel) => document.querySelector(sel);

function cartItems() {
  return [...state.cart].map(([productId, quantity]) => ({ productId, quantity }));
}

async function postJson(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return { ok: res.ok, data: await res.json() };
}

async function refreshQuote() {
  if (state.cart.size === 0) {
    state.quote = { subtotal: 0, shipping: 0, total: 0 };
  } else {
    const { data } = await postJson('/api/quote', { items: cartItems() });
    state.quote = data;
  }
  renderCart();
}

function renderProducts() {
  const container = $('#products');
  container.replaceChildren();
  for (const product of state.products) {
    const card = document.createElement('article');
    card.className = 'card';
    card.dataset.testid = 'product-card';

    const name = document.createElement('h3');
    name.textContent = product.name;
    const price = document.createElement('p');
    price.textContent = money(product.price);
    const button = document.createElement('button');
    button.textContent = 'Add to cart';
    button.setAttribute('aria-label', `Add ${product.name} to cart`);
    button.addEventListener('click', () => changeQuantity(product.id, 1));

    card.append(name, price, button);
    container.append(card);
  }
}

function renderCart() {
  const list = $('#cart-items');
  list.replaceChildren();

  let count = 0;
  for (const [productId, quantity] of state.cart) {
    count += quantity;
    const product = state.products.find((p) => p.id === productId);
    const li = document.createElement('li');
    li.dataset.testid = 'cart-item';

    const label = document.createElement('span');
    label.textContent = product.name;

    const minus = document.createElement('button');
    minus.textContent = '−';
    minus.setAttribute('aria-label', `Decrease quantity of ${product.name}`);
    minus.addEventListener('click', () => changeQuantity(productId, -1));

    const qty = document.createElement('span');
    qty.dataset.testid = 'item-quantity';
    qty.textContent = String(quantity);

    const plus = document.createElement('button');
    plus.textContent = '+';
    plus.setAttribute('aria-label', `Increase quantity of ${product.name}`);
    plus.addEventListener('click', () => changeQuantity(productId, 1));

    const remove = document.createElement('button');
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', `Remove ${product.name} from cart`);
    remove.addEventListener('click', () => changeQuantity(productId, -quantity));

    li.append(label, minus, qty, plus, remove);
    list.append(li);
  }

  $('[data-testid="cart-count"]').textContent = String(count);
  $('#empty-cart').hidden = state.cart.size > 0;
  $('[data-testid="subtotal"]').textContent = money(state.quote.subtotal);
  $('[data-testid="shipping"]').textContent = money(state.quote.shipping);
  $('[data-testid="total"]').textContent = money(state.quote.total);
  $('#checkout').disabled = state.cart.size === 0;
}

async function changeQuantity(productId, delta) {
  const next = (state.cart.get(productId) || 0) + delta;
  if (next <= 0) state.cart.delete(productId);
  else state.cart.set(productId, next);
  $('#confirmation').hidden = true;
  await refreshQuote();
}

async function checkout() {
  const { ok, data } = await postJson('/api/orders', { items: cartItems() });
  const message = $('#confirmation');
  if (!ok) {
    message.textContent = `Checkout failed: ${data.error}`;
    message.hidden = false;
    return;
  }
  state.cart.clear();
  await refreshQuote();
  message.textContent = `Order #${data.id} confirmed. Total paid: ${money(data.total)}`;
  message.hidden = false;
}

async function init() {
  const res = await fetch('/api/products');
  state.products = await res.json();
  renderProducts();
  renderCart();
  $('#checkout').addEventListener('click', checkout);
}

init();
