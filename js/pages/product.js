import { products } from '../data/products.js';
import { loadCart, saveCart, loadWishlist, saveWishlist } from '../utils/storage.js';
import { showToast } from '../utils/toast.js';
import { createProductCard } from '../components/productCard.js';

const qs = (s) => document.querySelector(s);

function formatPrice(p){
  return `$${p.toFixed(2)}`;
}

function getProductIdFromQuery(){
  const url = new URL(window.location.href);
  return url.searchParams.get('id');
}

export function initProductPage(){
  const id = getProductIdFromQuery();
  if(!id){
    const nameEl = qs('#product-name');
    if(nameEl) nameEl.textContent = 'Product not found';
    return;
  }
  const product = products.find(p => String(p.id) === String(id));
  if(!product) return;

  qs('#product-main-img').src = product.image;
  qs('#product-name').textContent = product.name;
  qs('#product-price').textContent = formatPrice(product.price);
  qs('#product-original').textContent = product.originalPrice ? formatPrice(product.originalPrice) : '';
  qs('#product-desc').textContent = product.description || '';

  // specs
  const specs = qs('#product-specs');
  specs.innerHTML = '';
  if(product.specs){
    const ul = document.createElement('ul');
    for(const k in product.specs){
      const li = document.createElement('li');
      li.textContent = `${k}: ${product.specs[k]}`;
      ul.appendChild(li);
    }
    specs.appendChild(ul);
  }

  // rating
  const ratingEl = qs('#product-rating');
  ratingEl.innerHTML = '';
  if(product.rating){
    ratingEl.textContent = '⭐'.repeat(Math.round(product.rating)) + ` (${product.reviews?.length || 0})`;
  }

  // reviews
  const reviewsSection = qs('#reviews-section');
  reviewsSection.innerHTML = '';
  const reviewList = document.createElement('div');
  reviewList.className = 'mb-3';
  (product.reviews || []).forEach(r => {
    const rdiv = document.createElement('div');
    rdiv.className = 'review mb-2';
    rdiv.innerHTML = `<strong>${r.name}</strong> — <small>${r.date}</small><div>${r.text}</div>`;
    reviewList.appendChild(rdiv);
  });
  reviewsSection.appendChild(reviewList);

  // simple review form (local only)
  const form = document.createElement('form');
  form.innerHTML = `
    <h5>Leave a review</h5>
    <div class="mb-2"><input class="form-control" name="name" placeholder="Your name (optional)"></div>
    <div class="mb-2"><textarea class="form-control" name="text" placeholder="Your review" required></textarea></div>
    <div><button class="btn btn-sm btn-primary" type="submit">Submit</button></div>
  `;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const fd = new FormData(form);
    const review = { name: fd.get('name') || 'Anonymous', text: fd.get('text'), date: new Date().toLocaleDateString() };
    product.reviews = product.reviews || [];
    product.reviews.unshift(review);
    showToast('Review added', 'success');
    // re-render
    initProductPage();
  });
  reviewsSection.appendChild(form);

  // related
  const relatedContainer = qs('#related-products');
  relatedContainer.innerHTML = '';
  if(product.relatedIds && product.relatedIds.length){
    product.relatedIds.forEach(rid => {
      const related = products.find(p => p.id === rid);
      if(related){
        const col = document.createElement('div');
        col.className = 'col-6 col-md-3 mb-3';
        col.appendChild(createProductCard(related));
        relatedContainer.appendChild(col);
      }
    });
  }

  // breadcrumb
  const breadcrumb = qs('#breadcrumb');
  breadcrumb.innerHTML = `<nav aria-label="breadcrumb"><ol class="breadcrumb"><li class="breadcrumb-item"><a href="index.html">Home</a></li><li class="breadcrumb-item active" aria-current="page">${product.name}</li></ol></nav>`;

  // buttons
  qs('#add-cart').addEventListener('click', ()=>{
    const cart = loadCart();
    const existing = cart.find(i=>i.id===product.id);
    if(existing) existing.qty++;
    else cart.push({ id: product.id, qty: 1, price: product.price, name: product.name, image: product.image });
    saveCart(cart);
    showToast('Added to cart', 'success', 2500, product.image);
    document.dispatchEvent(new Event('cart-updated'));
  });

  qs('#buy-now').addEventListener('click', ()=>{
    // quick buy: add to cart and go to cart
    const cart = loadCart();
    const existing = cart.find(i=>i.id===product.id);
    if(existing) existing.qty++;
    else cart.push({ id: product.id, qty: 1, price: product.price, name: product.name, image: product.image });
    saveCart(cart);
    document.dispatchEvent(new Event('cart-updated'));
    window.location.href = 'cart.html';
  });

  qs('#toggle-wishlist').addEventListener('click', ()=>{
    const wishlist = loadWishlist();
    const exists = wishlist.find(i=>i.id===product.id);
    if(exists){
      const idx = wishlist.findIndex(i=>i.id===product.id);
      wishlist.splice(idx,1);
      showToast('Removed from wishlist','info',2000,product.image);
    } else {
      wishlist.push({ id: product.id, name: product.name, price: product.price, image: product.image });
      showToast('Added to wishlist','success',2000,product.image);
    }
    saveWishlist(wishlist);
    document.dispatchEvent(new Event('wishlist-updated'));
  });

  // minimal image zoom: click to open in new tab (simple, avoids heavy libs)
  qs('#product-main-img').addEventListener('click', ()=>{
    window.open(product.image, '_blank');
  });
}

// auto init when page loads
if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', initProductPage);
} else {
  initProductPage();
}

export default initProductPage;
