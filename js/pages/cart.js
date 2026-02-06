import { loadCart, saveCart, loadWishlist } from "../utils/storage.js";
import { renderCart } from "../components/cart.js";
import { showToast } from "../utils/toast.js";

function updateCartUI() {
  renderCart("cart-container");
  renderOrderSummary();
  const cart = loadCart();
  const wishlist = loadWishlist();
  const total = cart.reduce((s, i) => s + ((i.price || 0) * (i.qty || 1)), 0);
  const totalEl = document.getElementById('checkout-total');
  if (totalEl) totalEl.textContent = `$${total}`;
  const cartCountEl = document.getElementById('cart-count');
  if (cartCountEl) cartCountEl.textContent = cart.length;
  const wishlistCountEl = document.getElementById('wishlist-count');
  if (wishlistCountEl) wishlistCountEl.textContent = wishlist.length;
}

function renderOrderSummary() {
  const cart = loadCart();
  const container = document.getElementById('order-items');
  if (!container) return;
  
  container.innerHTML = '';
  cart.forEach(item => {
    const row = document.createElement('div');
    row.className = 'summary-row';
    row.innerHTML = `
      <span>${item.name} x${item.qty || 1}</span>
      <span>$${((item.price || 0) * (item.qty || 1)).toFixed(2)}</span>
    `;
    container.appendChild(row);
  });
}

// Payment method selection
const paymentOptions = document.querySelectorAll('.payment-option');
const selectedPaymentInput = document.getElementById('selected-payment');

paymentOptions.forEach(option => {
  option.addEventListener('click', () => {
    paymentOptions.forEach(o => o.classList.remove('selected'));
    option.classList.add('selected');
    if (selectedPaymentInput) {
      selectedPaymentInput.value = option.dataset.method;
    }
  });
});

// Set default payment method
if (paymentOptions.length > 0) {
  paymentOptions[0].classList.add('selected');
}

// update UI when cart components emit changes
window.addEventListener('cart-changed', updateCartUI);

updateCartUI();

// handle checkout form
const form = document.getElementById('checkout-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const cart = loadCart();
    if (cart.length === 0) {
      showToast('Your cart is empty', 'warning');
      return;
    }

    const total = cart.reduce((s, i) => s + ((i.price || 0) * (i.qty || 1)), 0);
    const paymentMethod = data.payment_method || 'card';
    
    // show receipt in a new window for printing
    // group items by id to combine duplicates and compute qty/subtotals
    const grouped = cart.reduce((acc, it) => {
      const key = it.id || it.name;
      const qty = it.qty || 1;
      if (!acc[key]) acc[key] = { ...it, qty };
      else acc[key].qty += qty;
      return acc;
    }, {});
    const items = Object.values(grouped);
    const details = items.map(i => `<tr><td>${i.name}</td><td>${i.qty}</td><td>$${(i.price||0).toFixed(2)}</td><td>$${(((i.price||0)*(i.qty||1))).toFixed(2)}</td></tr>`).join('');

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Order Receipt</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 2rem; color: #333; }
          h2 { border-bottom: 2px solid #0095F6; padding-bottom: 1rem; }
          .section { margin-bottom: 2rem; }
          table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
          th, td { border: 1px solid #ddd; padding: 0.75rem; text-align: left; }
          th { background-color: #0095F6; color: white; }
          .total { font-weight: bold; font-size: 1.2rem; }
          .footer { margin-top: 2rem; text-align: center; color: #666; }
        </style>
      </head>
      <body>
        <h2>📋 Order Receipt</h2>
        
        <div class="section">
          <h3>Customer Information</h3>
          <p><strong>Name:</strong> ${data.name}</p>
          ${data.email ? `<p><strong>Email:</strong> ${data.email}</p>` : ''}
          <p><strong>Phone:</strong> ${data.phone}</p>
          <p><strong>Address:</strong> ${data.address}</p>
          <p><strong>Payment Method:</strong> ${paymentMethod.toUpperCase()}</p>
        </div>

        <div class="section">
          <h3>Order Items</h3>
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Qty</th>
                <th>Unit Price</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              ${details}
            </tbody>
          </table>
        </div>

        <div class="section total">
          <p>Total Amount: $${total}</p>
        </div>

        <div class="footer">
          <p>Thank you for your order! Order will be delivered within 3-5 business days.</p>
          <p>Order ID: #${Date.now()}</p>
        </div>
      </body>
      </html>
    `;
    const w = window.open('', '_blank');
    w.document.write(html);
    w.document.close();
    w.print();

    // Save order to localStorage for tracking
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push({
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      items: items, // save aggregated items
      total: total,
      customer: data,
      paymentMethod: paymentMethod,
      status: 'Processing'
    });
    localStorage.setItem('orders', JSON.stringify(orders));

    // Clear cart
    saveCart([]);
    updateCartUI();
    form.reset();
    paymentOptions[0].classList.add('selected');
    
    showToast('✓ Order placed successfully!', 'success');
    setTimeout(() => window.location.href = 'index.html', 2000);
  });
}

const resetBtn = document.getElementById('reset-order');
if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    if (!confirm('Reset order and clear cart?')) return;
    saveCart([]);
    const formEl = document.getElementById('checkout-form');
    if (formEl) formEl.reset();
    updateCartUI();
    paymentOptions[0].classList.add('selected');
  });
}

