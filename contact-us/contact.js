// =========================================================
// 1. DOM Elements Selection
// =========================================================
const backBtn = document.querySelector('#backBtn');
const themeToggle = document.querySelector('#themeToggle');
const themeIcon = document.querySelector('#themeIcon');
const contactForm = document.querySelector('#contactForm');
const submitBtn = document.querySelector('#submitBtn');
const statusBox = document.querySelector('#statusBox');

// =========================================================
// 2. Dark & Light Theme Sync
// =========================================================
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

// =========================================================
// 3. Back Button Navigation
// =========================================================
backBtn.addEventListener('click', () => {
  window.location.href = '../index.html';
});

// =========================================================
// 4. Direct Form Submission (Without Opening External Apps)
// =========================================================
contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Check if user is offline
  if (!navigator.onLine) {
    statusBox.style.display = 'block';
    statusBox.className = 'status-box status-error';
    statusBox.textContent = '❌ No internet connection! Please connect to the internet to send a message.';
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending... ⏳';
  statusBox.style.display = 'none';

  const formData = new FormData(contactForm);
  const object = Object.fromEntries(formData);
  const json = JSON.stringify(object);

  try {
    const response = await fetch('https://web3forms.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: json
    });

    const result = await response.json();

    if (result.success) {
      statusBox.style.display = 'block';
      statusBox.className = 'status-box status-success';
      statusBox.textContent = '✅ Thank you! Your message has been sent successfully.';
      contactForm.reset();
    } else {
      throw new Error(result.message || 'Submission failed');
    }
  } catch (error) {
    statusBox.style.display = 'block';
    statusBox.className = 'status-box status-error';
    statusBox.textContent = '⚠️ Sorry! Unable to send message right now. Please try again later.';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message 🚀';
  }
});