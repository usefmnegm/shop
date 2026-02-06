import { products } from '../data/products.js';
import { createProductCard } from './productCard.js';

export function initSort(containerId, sortSelectId) {
  const container = document.getElementById(containerId);
  const sortSelect = document.getElementById(sortSelectId);

  if (!container || !sortSelect) return;

  sortSelect.addEventListener('change', () => {
    let sortedProducts = [...products];
    const val = sortSelect.value;

    if (val === "price-asc") sortedProducts.sort((a,b)=>a.price-b.price);
    if (val === "price-desc") sortedProducts.sort((a,b)=>b.price-a.price);
    if (val === "name-asc") sortedProducts.sort((a,b)=>a.name.localeCompare(b.name));
    if (val === "name-desc") sortedProducts.sort((a,b)=>b.name.localeCompare(a.name));

    container.innerHTML = '';
    sortedProducts.forEach(p => container.appendChild(createProductCard(p)));
  });
}
