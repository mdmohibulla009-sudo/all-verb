// DOM Selectors
const indexView = document.querySelector('#indexView');
const lessonView = document.querySelector('#lessonView');
const lessonListEl = document.querySelector('#lessonList');
const lessonContentEl = document.querySelector('#lessonContent');
const readProgressText = document.querySelector('#readProgressText');

const backBtn = document.querySelector('#backBtn');
const headerTitle = document.querySelector('#headerTitle');
const headerSub = document.querySelector('#headerSub');
const themeToggle = document.querySelector('#themeToggle');
const themeIcon = document.querySelector('#themeIcon');

const prevLessonBtn = document.querySelector('#prevLessonBtn');
const nextLessonBtn = document.querySelector('#nextLessonBtn');
const markReadBtn = document.querySelector('#markReadBtn');

let currentLessonIndex = null;
let readLessons = JSON.parse(localStorage.getItem('spokenReadLessons')) || [];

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

// Offline Speech Synthesis (Clean Pause & No Slash)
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

// Render Lesson Cards
function renderLessonList() {
  readProgressText.textContent = `Completed: ${readLessons.length} / ${SPOKEN_LESSONS.length} Lessons`;

  lessonListEl.innerHTML = SPOKEN_LESSONS.map((lesson, index) => {
    const isRead = readLessons.includes(lesson.id);
    const numStr = String(lesson.id).padStart(2, '0');

    return `
      <button class="lesson-card ${isRead ? 'is-read' : ''}" data-index="${index}">
        <div class="lesson-left">
          <span class="lesson-num">${numStr}</span>
          <div class="lesson-info">
            <span class="lesson-title-en">${lesson.titleEn}</span>
            <span class="lesson-title-bn">${lesson.titleBn}</span>
          </div>
        </div>
        <span class="lesson-status">${isRead ? '✅' : '›'}</span>
      </button>
    `;
  }).join('');
}

// Open Specific Lesson
function openLesson(index) {
  currentLessonIndex = index;
  const lesson = SPOKEN_LESSONS[index];

  indexView.style.display = 'none';
  lessonView.style.display = 'block';
  headerTitle.textContent = `Lesson ${lesson.id}`;
  headerSub.textContent = `${lesson.titleEn} (${lesson.titleBn})`;

  const sectionsHtml = lesson.sections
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

      if (sec.practices && sec.practices.length > 0) {
        extraHtml += `
          <div class="practice-list">
            ${sec.practices
              .map(
                (pr, i) => `
              <div class="practice-item" data-practice-en="${pr.en}">
                <div class="practice-top">
                  <span class="practice-bn">${i + 1}. ${pr.bn}</span>
                  <span class="practice-hint">👁️ উত্তর দেখুন</span>
                </div>
                <div class="practice-answer">
                  <span class="practice-en">${pr.en}</span>
                  <span class="speak-mini">🔊</span>
                </div>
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
      <span class="lesson-tag">Lesson ${String(lesson.id).padStart(2, '0')}</span>
      <h2 class="lesson-title">${lesson.titleEn} (${lesson.titleBn})</h2>
    </div>
    ${sectionsHtml}
  `;

  // Update Bottom Navigation State
  prevLessonBtn.disabled = index === 0;
  nextLessonBtn.disabled = index === SPOKEN_LESSONS.length - 1;

  const isRead = readLessons.includes(lesson.id);
  markReadBtn.textContent = isRead ? '✅ Completed' : '✓ Mark as Read';
  markReadBtn.classList.toggle('completed', isRead);

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Back Button Logic
backBtn.addEventListener('click', () => {
  if (lessonView.style.display === 'block') {
    lessonView.style.display = 'none';
    indexView.style.display = 'block';
    headerTitle.textContent = 'Spoken English';
    headerSub.textContent = `${SPOKEN_LESSONS.length} Daily Rules & Structures`;
    currentLessonIndex = null;
    renderLessonList();
  } else {
    window.location.href = '../index.html';
  }
});

// Lesson Card Click
lessonListEl.addEventListener('click', e => {
  const card = e.target.closest('.lesson-card');
  if (!card) return;
  openLesson(Number(card.dataset.index));
});

// Example Audio & Practice Reveal Click
lessonContentEl.addEventListener('click', e => {
  const practiceItem = e.target.closest('.practice-item');
  if (practiceItem) {
    
    if (!practiceItem.classList.contains('revealed')) {
      practiceItem.classList.add('revealed');
      practiceItem.querySelector('.practice-hint').textContent = '✅ উত্তর';
      return;
    }
    
    if (e.target.closest('.speak-mini') || e.target.closest('.practice-answer')) {
      speakText(practiceItem.dataset.practiceEn);
    }
    return;
  }

  const speakItem = e.target.closest('[data-speak]');
  if (speakItem) {
    speakText(speakItem.dataset.speak);
  }
});

// Previous / Next / Mark Read Actions
prevLessonBtn.addEventListener('click', () => {
  if (currentLessonIndex > 0) openLesson(currentLessonIndex - 1);
});

nextLessonBtn.addEventListener('click', () => {
  if (currentLessonIndex < SPOKEN_LESSONS.length - 1) openLesson(currentLessonIndex + 1);
});

markReadBtn.addEventListener('click', () => {
  const lesson = SPOKEN_LESSONS[currentLessonIndex];
  if (readLessons.includes(lesson.id)) {
    readLessons = readLessons.filter(id => id !== lesson.id);
  } else {
    readLessons.push(lesson.id);
  }
  localStorage.setItem('spokenReadLessons', JSON.stringify(readLessons));
  openLesson(currentLessonIndex);
});

// Initial Boot
renderLessonList();