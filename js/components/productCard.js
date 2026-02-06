import { loadCart, saveCart, loadWishlist, saveWishlist } from '../utils/storage.js';
import { showToast } from '../utils/toast.js';

export function createProductCard(product) {
  const col = document.createElement('div');
  col.className = "product-item mb-4";

  const stockStatus = product.stock === 0 ? 'Out of Stock' : '';
  const badge = product.badge ? `<span class="product-badge badge-${product.badge.toLowerCase()}">${product.badge}</span>` : '';
  const originalPrice = product.originalPrice ? `<span class="price-original">$${product.originalPrice}</span>` : '';
  const rating = product.rating ? `
    <div class="product-rating">
      <div class="stars">
        ${Array(Math.round(product.rating)).fill('<span class="star">★</span>').join('')}
        ${Array(5 - Math.round(product.rating)).fill('<span class="star star-muted">★</span>').join('')}
      </div>
      <span>(${product.reviews} reviews)</span>
    </div>
  ` : '';

  col.innerHTML = `
    <div class="card h-100 position-relative">
      ${badge}
      <div class="product-img-wrap">
        <img src="${product.image}" class="card-img-top" alt="${product.name}" onerror="this.src='assets/images/products/placeholder.png'">
      </div>
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">${product.name}</h5>
        ${rating}
        <p class="card-text text-muted">${product.description || ''}</p>
        <div class="product-price">
          <span class="price-current">$${product.price}</span>
          ${originalPrice}
        </div>
        <div class="mt-auto d-flex flex-column gap-2 pt-3">
          <button class="btn btn-primary btn-add-cart btn-block w-100" ${product.stock === 0 ? 'disabled' : ''}>
            ${product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
          <button class="btn btn-outline-danger btn-wishlist w-100">
            ❤️ Wishlist
          </button>
        </div>
      </div>
    </div>
  `;

  if (product.stock > 0) {
    col.querySelector(".btn-add-cart").addEventListener("click", () => {
      const cart = loadCart();
      cart.push(product);
      saveCart(cart);
      const cartEl = document.getElementById("cart-count");
      if (cartEl) cartEl.textContent = cart.length;
      showToast(`✓ ${product.name} added to cart!`, 'success', 3000, product.image);
    });
  }

  col.querySelector(".btn-wishlist").addEventListener("click", () => {
    const wishlist = loadWishlist();
    const exists = wishlist.find(p => p.id === product.id);
    
    if (!exists) {
      wishlist.push(product);
      saveWishlist(wishlist);
      const wishlistEl = document.getElementById("wishlist-count");
      if (wishlistEl) wishlistEl.textContent = wishlist.length;
      showToast(`❤️ ${product.name} added to wishlist!`, 'success', 3000, product.image);
    } else {
      wishlist.splice(wishlist.findIndex(p => p.id === product.id), 1);
      saveWishlist(wishlist);
      const wishlistEl = document.getElementById("wishlist-count");
      if (wishlistEl) wishlistEl.textContent = wishlist.length;
      showToast(`Removed from wishlist`, 'info', 2200);
    }
  });

  return col;
}
