// =========================================================
// 1. DOM Elements Selection
// =========================================================
const backBtn = document.querySelector('#backBtn');
const themeToggle = document.querySelector('#themeToggle');
const themeIcon = document.querySelector('#themeIcon');

// =========================================================
// 2. Dark & Light Theme Sync (Matches Main App Theme)
// =========================================================
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('verbAppTheme', theme);
  themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// Load saved theme on page open
applyTheme(localStorage.getItem('verbAppTheme') || 'light');

// Toggle theme on button click
themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// =========================================================
// 3. Back Button Navigation (Returns to Home Page)
// =========================================================
backBtn.addEventListener('click', () => {
  window.location.href = '../index.html';
});