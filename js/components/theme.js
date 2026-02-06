import { saveTheme, loadTheme } from '../utils/storage.js';

const btn = document.getElementById('theme-toggle');

function applyTheme(theme) {
  if (theme === 'dark') document.body.classList.add('dark-theme');
  else document.body.classList.remove('dark-theme');
  if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

const current = loadTheme();
applyTheme(current);

if (btn) {
  btn.addEventListener('click', () => {
    const next = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
    applyTheme(next);
    saveTheme(next);
  });
}
