import { products } from "../data/products.js";
import { createProductCard } from "../components/productCard.js";
import { initSearchFilter } from "../components/searchFilter.js";
import { initSort } from "../components/sort.js";
import { createSkeletonCard } from "../components/skeleton.js";
import { initFilters } from "../components/filters.js";

const container = document.getElementById("products-container");

function renderProducts(list){
  container.innerHTML = '';
  if(!list.length){
    container.innerHTML = '<div class="product-item"><p class="text-muted">No products found.</p></div>';
    return;
  }
  list.forEach(product => {
    // `createProductCard` already returns an element with `.product-item`
    const item = createProductCard(product);
    container.appendChild(item);
  });
}

// Show skeleton loader first
for(let i=0; i<4; i++){
  container.appendChild(createSkeletonCard());
}

// Simulate load delay and initialize filters/search/sort
setTimeout(()=>{
  renderProducts(products.slice());
  const cartEl = document.getElementById("cart-count");
  const wishlistEl = document.getElementById("wishlist-count");
  if (cartEl) cartEl.textContent = JSON.parse(localStorage.getItem("cart") || "[]").length;
  if (wishlistEl) wishlistEl.textContent = JSON.parse(localStorage.getItem("wishlist") || "[]").length;
  initSearchFilter("products-container","search-input");
  initSort("products-container","sort-select");

  // init filters: inject a small filter bar above the grid
  initFilters({ parentSelector: '.container.mb-5', products, onChange: (filtered)=> renderProducts(filtered) });

}, 300);
