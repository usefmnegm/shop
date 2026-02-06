export function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

export function loadCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

export function saveWishlist(wishlist) {
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

export function loadWishlist() {
  return JSON.parse(localStorage.getItem("wishlist")) || [];
}

export function saveTheme(theme) {
  localStorage.setItem('theme', theme);
}

export function loadTheme() {
  return localStorage.getItem('theme') || 'light';
}
