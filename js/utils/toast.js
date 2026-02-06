// Toast notification system for feedback
export function showToast(message, type = 'success', duration = 3000, imageUrl = null) {
  // Create toast container if it doesn't exist
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  // Create toast element
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  if (imageUrl) {
    const thumb = document.createElement('div');
    thumb.className = 'toast-thumb';
    const img = document.createElement('img');
    img.src = imageUrl;
    img.alt = '';
    thumb.appendChild(img);
    toast.appendChild(thumb);
  }
  const text = document.createElement('div');
  text.className = 'toast-text';
  text.textContent = message;
  toast.appendChild(text);
  toast.role = 'alert';
  toast.setAttribute('aria-live', 'polite');

  toastContainer.appendChild(toast);

  // Trigger animation
  setTimeout(() => toast.classList.add('show'), 10);

  // Remove after duration
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}
