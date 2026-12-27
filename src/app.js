import { getSubtotal, getTotal, SHIPPING } from './cart.js';
import { icons, products } from './products.js';

const items = [];
const $ = id => document.getElementById(id);
const usd = value => `$${value}`;
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name]}</svg>`;

function render() {
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  $('cart-count').textContent = count;
  $('empty').hidden = count > 0;
  $('summary').hidden = count === 0;
  $('lines').innerHTML = items
    .map(item => `<li><span>${item.name} <small>x ${item.quantity}</small></span><b>${usd(item.price * item.quantity)}</b></li>`)
    .join('');
  $('subtotal').textContent = usd(getSubtotal(items));
  $('shipping').textContent = usd(SHIPPING);
  $('total').textContent = usd(getTotal(items));
}

function add(product) {
  const line = items.find(item => item.id === product.id);
  if (line) line.quantity += 1;
  else items.push({ ...product, quantity: 1 });
  render();
}

for (const product of products) {
  const card = document.createElement('article');
  card.innerHTML = `
    <div class="art" style="background:${product.color}">${icon(product.icon)}</div>
    <h2>${product.name}</h2>
    <p>${product.note}</p>
    <div class="row"><b>${usd(product.price)}</b><button aria-label="Add ${product.name}">Add to cart</button></div>`;
  card.querySelector('button').addEventListener('click', () => add(product));
  $('products').append(card);
}

$('order').addEventListener('click', () => {
  $('thanks').textContent = `Order placed. You paid ${$('total').textContent}.`;
  items.length = 0;
  render();
});

render();
