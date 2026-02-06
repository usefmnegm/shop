import { loadWishlist, saveWishlist, loadCart, saveCart } from '../utils/storage.js';

function initCounters() {
  const cartEl = document.getElementById('cart-count');
  const wishlistEl = document.getElementById('wishlist-count');
  if (cartEl) cartEl.textContent = loadCart().length;
  if (wishlistEl) wishlistEl.textContent = loadWishlist().length;
}

function renderWishlist() {
  const container = document.getElementById('wishlist-container');
  const wishlist = loadWishlist();
  container.innerHTML = '';

  if (!wishlist || wishlist.length === 0) {
    container.innerHTML = '<p>Your wishlist is empty.</p>';
    return;
  }

  wishlist.forEach(item => {
    const div = document.createElement('div');
    div.className = 'card mb-3';
    div.innerHTML = `
      <div class="card-body d-flex justify-content-between align-items-center">
        <div>
          <strong>${item.name}</strong>
          <div>$${item.price}</div>
        </div>
        <div>
          <button class="btn btn-sm btn-primary btn-move">Add to Cart</button>
          <button class="btn btn-sm btn-danger btn-remove">Remove</button>
        </div>
      </div>
    `;

    div.querySelector('.btn-remove').addEventListener('click', () => {
      const list = loadWishlist();
      const idx = list.findIndex(p => p.id === item.id);
      if (idx > -1) list.splice(idx, 1);
      saveWishlist(list);
      const wishlistEl = document.getElementById('wishlist-count');
      if (wishlistEl) wishlistEl.textContent = list.length;
      renderWishlist();
    });

    div.querySelector('.btn-move').addEventListener('click', () => {
      const cart = loadCart();
      if (!cart.find(p => p.id === item.id)) {
        cart.push(item);
        saveCart(cart);
      }
      const list = loadWishlist();
      const idx = list.findIndex(p => p.id === item.id);
      if (idx > -1) list.splice(idx, 1);
      saveWishlist(list);
      const wishlistEl = document.getElementById('wishlist-count');
      const cartEl = document.getElementById('cart-count');
      if (wishlistEl) wishlistEl.textContent = list.length;
      if (cartEl) cartEl.textContent = cart.length;
      renderWishlist();
      // moved to cart — no blocking alert
    });

    container.appendChild(div);
  });
}

initCounters();
renderWishlist();
