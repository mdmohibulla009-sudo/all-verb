// DOM Selectors
const themeToggle = document.querySelector('#themeToggle');
const themeIcon = document.querySelector('#themeIcon');
const menuBtn = document.querySelector('#menuBtn');
const closeDrawerBtn = document.querySelector('#closeDrawerBtn');
const appDrawer = document.querySelector('#appDrawer');
const drawerOverlay = document.querySelector('#drawerOverlay');
const votdCard = document.querySelector('#votdCard');

// Theme Setup
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('verbAppTheme', theme);
  themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

applyTheme(localStorage.getItem('verbAppTheme') || 'light');

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// Side Drawer Toggle
function openDrawer() {
  appDrawer.classList.add('open');
  drawerOverlay.classList.add('open');
  appDrawer.setAttribute('aria-hidden', 'false');
}

function closeDrawer() {
  appDrawer.classList.remove('open');
  drawerOverlay.classList.remove('open');
  appDrawer.setAttribute('aria-hidden', 'true');
}

menuBtn.addEventListener('click', openDrawer);
closeDrawerBtn.addEventListener('click', closeDrawer);
drawerOverlay.addEventListener('click', closeDrawer);

// Drawer Menu Actions
document.querySelector('#rateAppBtn').addEventListener('click', () => {
  alert('Play Store rating link will open here once published!');
  closeDrawer();
});

document.querySelector('#shareAppBtn').addEventListener('click', () => {
  if (navigator.share) {
    navigator.share({
      title: 'Verb Forms Master',
      text: 'Learn English verb forms with Bengali pronunciation and offline audio!',
      url: window.location.href
    });
  } else {
    alert('Copy this link to share: ' + window.location.href);
  }
  closeDrawer();
});

document.querySelector('#aboutAppBtn').addEventListener('click', () => {
  alert(
    'English Master v1.0\n\n' +
    'Your Complete Offline English Learning Companion:\n' +
    '• 5 Forms of English Verbs with Bengali Pronunciation\n' +
    '• Basics Grammar (14 Foundation Topics)\n' +
    '• Master of Tense (27 Easy Chapters)\n' +
    '• Spoken English (36 Daily Rules, Practices & Stories)\n' +
    '• 100% Offline Audio & Eye-Comfort Dark Mode'
  );
  closeDrawer();
});

document.querySelector('#resetProgressBtn').addEventListener('click', () => {
  if (confirm('Reset all Bookmarked and Learned verbs?')) {
    localStorage.removeItem('verbBookmarks');
    localStorage.removeItem('verbLearned');
    updateDashboardCounts();
    closeDrawer();
  }
});

// Render Verb of the Day
function renderVerbOfTheDay() {
  if (typeof VERBS_DATA === 'undefined' || VERBS_DATA.length === 0) return;
  const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % VERBS_DATA.length;
  const verb = VERBS_DATA[dayIndex];

  votdCard.innerHTML = `
    <span class="votd-badge">✨ Verb of the Day</span>
    <h2 class="votd-word">"${verb.word}"</h2>
    <p class="votd-forms">${verb.forms.base.en} • ${verb.forms.past.en} • ${verb.forms.participle.en}</p>
    <p class="votd-meaning">${verb.meaningBn} — ${verb.meaningEn}</p>
  `;
}

// Update All Category Counts
function updateDashboardCounts() {
  if (typeof VERBS_DATA === 'undefined') return;
  const bookmarks = JSON.parse(localStorage.getItem('verbBookmarks')) || [];
  const learned = JSON.parse(localStorage.getItem('verbLearned')) || [];

  document.querySelector('#count-all').textContent = `(${VERBS_DATA.length})`;
  document.querySelector('#count-regular').textContent = `(${VERBS_DATA.filter(v => v.pattern === 'regular-ed').length})`;
  document.querySelector('#count-irregular').textContent = `(${VERBS_DATA.filter(v => v.type === 'irregular').length})`;

  document.querySelector('#count-all-same').textContent = `${VERBS_DATA.filter(v => v.pattern === 'all-same').length} verbs`;
  document.querySelector('#count-v2-v3-same').textContent = `${VERBS_DATA.filter(v => v.pattern === 'v2-v3-same').length} verbs`;
  document.querySelector('#count-all-different').textContent = `${VERBS_DATA.filter(v => v.pattern === 'all-different').length} verbs`;
  document.querySelector('#count-v1-v3-same').textContent = `${VERBS_DATA.filter(v => v.pattern === 'v1-v3-same').length} verbs`;

  document.querySelector('#count-bookmarked').textContent = bookmarks.length;
  document.querySelector('#count-learned').textContent = learned.length;
}

// Initialize Home Page
renderVerbOfTheDay();
updateDashboardCounts();

// =========================================================
// Register Service Worker & Handle App Install Button
// =========================================================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((err) => {
      console.log('Service Worker registration failed:', err);
    });
  });
}

let deferredPrompt;
const installBtn = document.querySelector('#installBtn');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  if (installBtn) {
    installBtn.style.display = 'inline-flex';
    installBtn.style.alignItems = 'center';
  }
});

if (installBtn) {
  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      installBtn.style.display = 'none';
    }
    deferredPrompt = null;
  });
}