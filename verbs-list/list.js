// DOM Selectors
const verbListEl = document.querySelector('#verbList');
const searchInput = document.querySelector('#searchInput');
const clearSearchBtn = document.querySelector('#clearSearchBtn');
const resultCountEl = document.querySelector('#resultCount');
const pageTitleEl = document.querySelector('#pageTitle');
const alphabetNav = document.querySelector('#alphabetNav');
const themeToggle = document.querySelector('#themeToggle');
const themeIcon = document.querySelector('#themeIcon');

// Read Filter from URL Query Parameter
const urlParams = new URLSearchParams(window.location.search);
const currentFilter = urlParams.get('filter') || 'all';

let searchQuery = '';
let bookmarkedWords = JSON.parse(localStorage.getItem('verbBookmarks')) || [];
let learnedWords = JSON.parse(localStorage.getItem('verbLearned')) || [];

const FILTER_TITLES = {
  'all': 'All Verbs',
  'regular-ed': 'Regular Verbs (-ed)',
  'irregular-all': 'Irregular Verbs',
  'all-same': 'All 3 Forms Same',
  'v2-v3-same': 'Past = Past Participle',
  'all-different': 'All 3 Forms Different',
  'v1-v3-same': 'Base = Past Participle',
  'bookmarked': 'Bookmarked Verbs',
  'learned': 'Learned Verbs'
};

pageTitleEl.textContent = FILTER_TITLES[currentFilter] || 'All Verbs';

// Sort Verbs Alphabetically
const sortedVerbs = [...VERBS_DATA].sort((a, b) => a.word.localeCompare(b.word));

// Theme Toggle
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

// Offline Speech Synthesis
function speakWord(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
}

// Filter Logic
function getFilteredVerbs() {
  return sortedVerbs.filter(verb => {
    const matchesSearch =
      verb.word.toLowerCase().includes(searchQuery) ||
      verb.forms.past.en.toLowerCase().includes(searchQuery) ||
      verb.forms.participle.en.toLowerCase().includes(searchQuery);

    if (!matchesSearch) return false;

    if (currentFilter === 'all') return true;
    if (currentFilter === 'irregular-all') return verb.type === 'irregular';
    if (currentFilter === 'bookmarked') return bookmarkedWords.includes(verb.word);
    if (currentFilter === 'learned') return learnedWords.includes(verb.word);
    return verb.pattern === currentFilter;
  });
}

// Render Right-Side A-Z Sidebar with Counts
function renderAlphabetNav(letterCounts) {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  alphabetNav.innerHTML = letters
    .map(letter => {
      const count = letterCounts[letter] || 0;
      return `
        <button class="alpha-btn" data-letter="${letter}" ${count > 0 ? '' : 'disabled'}>
          <span class="alpha-letter">${letter}</span>
          <span class="alpha-count">${count}</span>
        </button>
      `;
    })
    .join('');
}

// Render Verb Cards
function renderVerbs() {
  const filtered = getFilteredVerbs();
  resultCountEl.textContent = `Showing ${filtered.length} verb${filtered.length === 1 ? '' : 's'}`;

  if (filtered.length === 0) {
    verbListEl.innerHTML = `
      <div class="empty-state">
        <h3>No verbs found</h3>
        <p>Try clearing the search bar or go back to choose another category.</p>
      </div>
    `;
    renderAlphabetNav({});
    return;
  }

  const letterCounts = {};
  let lastLetter = '';
  let html = '';

  filtered.forEach(verb => {
    const firstLetter = verb.word.charAt(0).toUpperCase();
    letterCounts[firstLetter] = (letterCounts[firstLetter] || 0) + 1;

    if (firstLetter !== lastLetter) {
      html += `<div class="letter-divider" id="letter-${firstLetter}">${firstLetter}</div>`;
      lastLetter = firstLetter;
    }

    const isBookmarked = bookmarkedWords.includes(verb.word);
    const isLearned = learnedWords.includes(verb.word);

    html += `
      <article class="verb-card ${isLearned ? 'learned-card' : ''}">
        <div class="card-top">
          <div class="word-title-group">
            <h2 class="word-title">${verb.word}</h2>
            <span class="type-badge ${verb.type === 'regular' ? 'type-regular' : 'type-irregular'}">${verb.type}</span>
          </div>
          <div class="card-actions">
            <button class="action-icon speak-btn" data-speak="${verb.word}" title="Pronounce">🔊</button>
            <button class="action-icon bookmark-btn ${isBookmarked ? 'active-bookmark' : ''}" data-word="${verb.word}" title="Bookmark">🔖</button>
            <button class="action-icon learned-btn ${isLearned ? 'active-learned' : ''}" data-word="${verb.word}" title="Learned">✓</button>
          </div>
        </div>

        <div class="forms-grid">
          <div class="form-cell" data-speak="${verb.forms.base.en}">
            <span class="form-label">BASE</span>
            <span class="form-en">${verb.forms.base.en}</span>
            <span class="form-bn">${verb.forms.base.bn}</span>
          </div>
          <div class="form-cell" data-speak="${verb.forms.past.en}">
            <span class="form-label">PAST</span>
            <span class="form-en">${verb.forms.past.en}</span>
            <span class="form-bn">${verb.forms.past.bn}</span>
          </div>
          <div class="form-cell" data-speak="${verb.forms.participle.en}">
            <span class="form-label">PAST PART.</span>
            <span class="form-en">${verb.forms.participle.en}</span>
            <span class="form-bn">${verb.forms.participle.bn}</span>
          </div>
          <div class="form-cell" data-speak="${verb.forms.third.en}">
            <span class="form-label">3RD</span>
            <span class="form-en">${verb.forms.third.en}</span>
            <span class="form-bn">${verb.forms.third.bn}</span>
          </div>
          <div class="form-cell" data-speak="${verb.forms.ing.en}">
            <span class="form-label">-ING</span>
            <span class="form-en">${verb.forms.ing.en}</span>
            <span class="form-bn">${verb.forms.ing.bn}</span>
          </div>
        </div>

        <div class="card-footer">
          <div class="meaning-box">
            <span class="meaning-bn">${verb.meaningBn}</span>
            <span class="meaning-en">${verb.meaningEn}</span>
          </div>
          <span class="pattern-tag">${verb.patternLabel}</span>
        </div>
      </article>
    `;
  });

  verbListEl.innerHTML = html;
  renderAlphabetNav(letterCounts);
}

// Card Actions & Audio Events
verbListEl.addEventListener('click', (e) => {
  const speakTarget = e.target.closest('[data-speak]');
  if (speakTarget) {
    speakWord(speakTarget.dataset.speak);
    return;
  }

  const bookmarkBtn = e.target.closest('.bookmark-btn');
  if (bookmarkBtn) {
    const word = bookmarkBtn.dataset.word;
    if (bookmarkedWords.includes(word)) {
      bookmarkedWords = bookmarkedWords.filter(w => w !== word);
    } else {
      bookmarkedWords.push(word);
    }
    localStorage.setItem('verbBookmarks', JSON.stringify(bookmarkedWords));
    renderVerbs();
    return;
  }

  const learnedBtn = e.target.closest('.learned-btn');
  if (learnedBtn) {
    const word = learnedBtn.dataset.word;
    if (learnedWords.includes(word)) {
      learnedWords = learnedWords.filter(w => w !== word);
    } else {
      learnedWords.push(word);
    }
    localStorage.setItem('verbLearned', JSON.stringify(learnedWords));
    renderVerbs();
  }
});

// Search Events
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  clearSearchBtn.style.display = searchQuery ? 'flex' : 'none';
  renderVerbs();
});

clearSearchBtn.addEventListener('click', () => {
  searchInput.value = '';
  searchQuery = '';
  clearSearchBtn.style.display = 'none';
  searchInput.focus();
  renderVerbs();
});

// A-Z Jump Events
alphabetNav.addEventListener('click', (e) => {
  const btn = e.target.closest('.alpha-btn');
  if (!btn || btn.disabled) return;
  const targetEl = document.getElementById(`letter-${btn.dataset.letter}`);
  if (targetEl) {
    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

// Initial Load
renderVerbs();