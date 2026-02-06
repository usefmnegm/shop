import { products } from '../data/products.js';
import { createProductCard } from './productCard.js';

export function initSearchFilter(containerId, searchInputId) {
  const container = document.getElementById(containerId);
  const searchInput = document.getElementById(searchInputId);

  if (!container || !searchInput) return;

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    container.innerHTML = '';
    const filtered = products.filter(p => p.name.toLowerCase().includes(query));
    filtered.forEach(product => container.appendChild(createProductCard(product)));
  });
}
