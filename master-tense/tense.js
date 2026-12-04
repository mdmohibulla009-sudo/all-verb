// DOM Selectors
const indexView = document.querySelector('#indexView');
const lessonView = document.querySelector('#lessonView');
const chapterListEl = document.querySelector('#chapterList');
const lessonContentEl = document.querySelector('#lessonContent');
const readProgressText = document.querySelector('#readProgressText');

const backBtn = document.querySelector('#backBtn');
const headerTitle = document.querySelector('#headerTitle');
const headerSub = document.querySelector('#headerSub');
const themeToggle = document.querySelector('#themeToggle');
const themeIcon = document.querySelector('#themeIcon');

const prevChapterBtn = document.querySelector('#prevChapterBtn');
const nextChapterBtn = document.querySelector('#nextChapterBtn');
const markReadBtn = document.querySelector('#markReadBtn');

let currentChapterIndex = null;
let readChapters = JSON.parse(localStorage.getItem('tenseReadChapters')) || [];

// Theme Management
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
function speakText(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();

  const cleanSpeechText = text
    .replace(/\s*[—–-]\s*/g, ', ... ')
    .replace(/\s*\/\s*/g, ', ');

  const utterance = new SpeechSynthesisUtterance(cleanSpeechText);
  utterance.lang = 'en-US';
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}

// Render 27 Chapter Cards
function renderChapterList() {
  readProgressText.textContent = `Completed: ${readChapters.length} / ${TENSE_CHAPTERS.length} Chapters`;

  chapterListEl.innerHTML = TENSE_CHAPTERS.map((chapter, index) => {
    const isRead = readChapters.includes(chapter.id);
    const numStr = String(chapter.id).padStart(2, '0');

    return `
      <button class="chapter-card ${isRead ? 'is-read' : ''}" data-index="${index}">
        <div class="chapter-left">
          <span class="chapter-num">${numStr}</span>
          <span class="chapter-title">${chapter.title}</span>
        </div>
        <span class="chapter-status">${isRead ? '✅' : '›'}</span>
      </button>
    `;
  }).join('');
}

// Open Specific Chapter Lesson
function openLesson(index) {
  currentChapterIndex = index;
  const chapter = TENSE_CHAPTERS[index];

  indexView.style.display = 'none';
  lessonView.style.display = 'block';
  headerTitle.textContent = `Chapter ${chapter.id}`;
  headerSub.textContent = chapter.title;

  const sectionsHtml = chapter.sections
    .map(sec => {
      let extraHtml = '';

      if (sec.formula) {
        extraHtml += `<div class="formula-box">${sec.formula}</div>`;
      }

      if (sec.examples && sec.examples.length > 0) {
        extraHtml += `
          <div class="example-list">
            ${sec.examples
              .map(
                ex => `
              <div class="example-item" data-speak="${ex.en}">
                <div>
                  <span class="ex-en">${ex.en}</span>
                  <span class="ex-bn">${ex.bn}</span>
                </div>
                <span class="speak-mini">🔊</span>
              </div>
            `
              )
              .join('')}
          </div>
        `;
      }

      return `
        <div class="lesson-section">
          <h3>${sec.heading}</h3>
          <p class="lesson-text">${sec.content}</p>
          ${extraHtml}
        </div>
      `;
    })
    .join('');

  lessonContentEl.innerHTML = `
    <div class="lesson-header">
      <span class="lesson-tag">Chapter ${String(chapter.id).padStart(2, '0')}</span>
      <h2 class="lesson-title">${chapter.title}</h2>
    </div>
    ${sectionsHtml}
  `;

  // Update Bottom Navigation State
  prevChapterBtn.disabled = index === 0;
  nextChapterBtn.disabled = index === TENSE_CHAPTERS.length - 1;

  const isRead = readChapters.includes(chapter.id);
  markReadBtn.textContent = isRead ? '✅ Completed' : '✓ Mark as Read';
  markReadBtn.classList.toggle('completed', isRead);

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Return to Chapter List or Home Page
backBtn.addEventListener('click', () => {
  if (lessonView.style.display === 'block') {
    lessonView.style.display = 'none';
    indexView.style.display = 'block';
    headerTitle.textContent = 'Master of Tense';
    headerSub.textContent = '27 Easy Lessons in Bengali';
    currentChapterIndex = null;
    renderChapterList();
  } else {
    window.location.href = '../index.html';
  }
});

// Chapter Card Click
chapterListEl.addEventListener('click', e => {
  const card = e.target.closest('.chapter-card');
  if (!card) return;
  openLesson(Number(card.dataset.index));
});

// Example Audio Click
lessonContentEl.addEventListener('click', e => {
  const speakItem = e.target.closest('[data-speak]');
  if (speakItem) {
    speakText(speakItem.dataset.speak);
  }
});

// Previous / Next / Mark Read Actions
prevChapterBtn.addEventListener('click', () => {
  if (currentChapterIndex > 0) openLesson(currentChapterIndex - 1);
});

nextChapterBtn.addEventListener('click', () => {
  if (currentChapterIndex < TENSE_CHAPTERS.length - 1) openLesson(currentChapterIndex + 1);
});

markReadBtn.addEventListener('click', () => {
  const chapter = TENSE_CHAPTERS[currentChapterIndex];
  if (readChapters.includes(chapter.id)) {
    readChapters = readChapters.filter(id => id !== chapter.id);
  } else {
    readChapters.push(chapter.id);
  }
  localStorage.setItem('tenseReadChapters', JSON.stringify(readChapters));
  openLesson(currentChapterIndex);
});

// Initial Boot
renderChapterList();