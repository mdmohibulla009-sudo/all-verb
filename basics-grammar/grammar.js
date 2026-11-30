// DOM Selectors
const indexView = document.querySelector('#indexView');
const lessonView = document.querySelector('#lessonView');
const topicListEl = document.querySelector('#topicList');
const lessonContentEl = document.querySelector('#lessonContent');
const readProgressText = document.querySelector('#readProgressText');

const backBtn = document.querySelector('#backBtn');
const headerTitle = document.querySelector('#headerTitle');
const headerSub = document.querySelector('#headerSub');
const themeToggle = document.querySelector('#themeToggle');
const themeIcon = document.querySelector('#themeIcon');

const prevTopicBtn = document.querySelector('#prevTopicBtn');
const nextTopicBtn = document.querySelector('#nextTopicBtn');
const markReadBtn = document.querySelector('#markReadBtn');

let currentTopicIndex = null;
let readTopics = JSON.parse(localStorage.getItem('grammarReadTopics')) || [];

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
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
}

// Render 13 Foundation Topic Cards
function renderTopicList() {
  readProgressText.textContent = `Completed: ${readTopics.length} / ${GRAMMAR_TOPICS.length} Topics`;

  topicListEl.innerHTML = GRAMMAR_TOPICS.map((topic, index) => {
    const isRead = readTopics.includes(topic.id);
    const numStr = String(topic.id).padStart(2, '0');

    return `
      <button class="topic-card ${isRead ? 'is-read' : ''}" data-index="${index}">
        <div class="topic-left">
          <span class="topic-num">${numStr}</span>
          <div class="topic-info">
            <span class="topic-title-en">${topic.titleEn}</span>
            <span class="topic-title-bn">${topic.titleBn}</span>
          </div>
        </div>
        <span class="topic-status">${isRead ? '✅' : '›'}</span>
      </button>
    `;
  }).join('');
}

// Open Specific Topic Lesson
function openLesson(index) {
  currentTopicIndex = index;
  const topic = GRAMMAR_TOPICS[index];

  indexView.style.display = 'none';
  lessonView.style.display = 'block';
  headerTitle.textContent = `Topic ${topic.id}`;
  headerSub.textContent = `${topic.titleEn} (${topic.titleBn})`;

  const sectionsHtml = topic.sections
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
      <span class="lesson-tag">Topic ${String(topic.id).padStart(2, '0')}</span>
      <h2 class="lesson-title">${topic.titleEn} (${topic.titleBn})</h2>
    </div>
    ${sectionsHtml}
  `;

  // Update Bottom Navigation State
  prevTopicBtn.disabled = index === 0;
  nextTopicBtn.disabled = index === GRAMMAR_TOPICS.length - 1;

  const isRead = readTopics.includes(topic.id);
  markReadBtn.textContent = isRead ? '✅ Completed' : '✓ Mark as Read';
  markReadBtn.classList.toggle('completed', isRead);

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Back Button Logic
backBtn.addEventListener('click', () => {
  if (lessonView.style.display === 'block') {
    lessonView.style.display = 'none';
    indexView.style.display = 'block';
    headerTitle.textContent = 'Basics Grammar';
    headerSub.textContent = `${GRAMMAR_TOPICS.length} Essential Foundation Topics`;
    currentTopicIndex = null;
    renderTopicList();
  } else {
    window.location.href = '../index.html';
  }
});

// Topic Card Click
topicListEl.addEventListener('click', e => {
  const card = e.target.closest('.topic-card');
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
prevTopicBtn.addEventListener('click', () => {
  if (currentTopicIndex > 0) openLesson(currentTopicIndex - 1);
});

nextTopicBtn.addEventListener('click', () => {
  if (currentTopicIndex < GRAMMAR_TOPICS.length - 1) openLesson(currentTopicIndex + 1);
});

markReadBtn.addEventListener('click', () => {
  const topic = GRAMMAR_TOPICS[currentTopicIndex];
  if (readTopics.includes(topic.id)) {
    readTopics = readTopics.filter(id => id !== topic.id);
  } else {
    readTopics.push(topic.id);
  }
  localStorage.setItem('grammarReadTopics', JSON.stringify(readTopics));
  openLesson(currentTopicIndex);
});

// Initial Boot
renderTopicList();