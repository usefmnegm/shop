import { loadCart, saveCart } from '../utils/storage.js';
import { showToast } from '../utils/toast.js';

export function renderCart(containerId) {
  const container = document.getElementById(containerId);
  const cart = loadCart();

  if (!container) return;

  container.innerHTML = '';
  if (cart.length === 0) {
    container.innerHTML = '<p class="text-muted text-center py-4">Your cart is empty. Start shopping!</p>';
    return;
  }

  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'card mb-3';
    div.innerHTML = `
      <div class="card-body d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
        <div class="d-flex align-items-center gap-3 w-100">
          <div class="cart-thumb">
            <img src="${item.image || 'assets/images/products/placeholder.png'}" alt="${item.name}">
          </div>
          <div class="flex-grow-1">
            <div class="fw-600">${item.name}</div>
            <div class="text-muted">$${item.price}</div>
          </div>
        </div>
        <div class="ms-auto d-flex gap-2 align-items-center">
          <button class="btn btn-sm btn-secondary btn-micro btn-decrease">−</button>
          <div class="qty-badge">${item.qty || 1}</div>
          <button class="btn btn-sm btn-secondary btn-micro btn-increase">+</button>
          <button class="btn btn-sm btn-danger btn-remove">Remove</button>
        </div>
      </div>
    `;
    div.querySelector('.btn-remove').addEventListener('click', () => {
      const productName = item.name;
      const index = cart.findIndex(p => p.id === item.id);
      if (index > -1) cart.splice(index, 1);
      saveCart(cart);
      const cartEl = document.getElementById("cart-count");
      if (cartEl) cartEl.textContent = cart.length;
      const totalEl = document.getElementById('checkout-total');
      if (totalEl) {
        const total = cart.reduce((s, i) => s + ((i.price || 0) * (i.qty || 1)), 0);
        totalEl.textContent = `$${total}`;
      }
      renderCart(containerId);
      window.dispatchEvent(new Event('cart-changed'));
      showToast(`${productName} removed from cart`, 'info');
    });

    // quantity handlers (local only)
    const dec = div.querySelector('.btn-decrease');
    const inc = div.querySelector('.btn-increase');
    if (dec) dec.addEventListener('click', ()=>{
      const idx = cart.findIndex(p=>p.id===item.id);
      if (idx > -1){
        cart[idx].qty = Math.max(1, (cart[idx].qty||1)-1);
        saveCart(cart);
        renderCart(containerId);
        window.dispatchEvent(new Event('cart-changed'));
      }
    });
    if (inc) inc.addEventListener('click', ()=>{
      const idx = cart.findIndex(p=>p.id===item.id);
      if (idx > -1){
        cart[idx].qty = (cart[idx].qty||1)+1;
        saveCart(cart);
        renderCart(containerId);
        window.dispatchEvent(new Event('cart-changed'));
      }
    });
    container.appendChild(div);
  });
}
