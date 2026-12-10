const CACHE_NAME = 'english-master-v1';

// (Offline Cache)
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './manifest.json',
  './icon-512.png',

  // 1. Verbs List
  './verbs-list/list.html',
  './verbs-list/list.css',
  './verbs-list/list.js',
  './verbs-list/verbs.js',

  // 2. Basics Grammar
  './basics-grammar/grammar.html',
  './basics-grammar/grammar.css',
  './basics-grammar/grammar.js',
  './basics-grammar/grammar-data.js',

  // 3. Master of Tense
  './master-tense/tense.html',
  './master-tense/tense.css',
  './master-tense/tense.js',
  './master-tense/tense-data.js',

  // 4. Spoken English
  './spoken-english/spoken.html',
  './spoken-english/spoken.css',
  './spoken-english/spoken.js',
  './spoken-english/spoken-data.js',

  // 5. Privacy Policy & Contact Us
  './privacy-policy/privacy.html',
  './privacy-policy/privacy.css',
  './privacy-policy/privacy.js',
  './contact-us/contact.html',
  './contact-us/contact.css',
  './contact-us/contact.js'
];

// Install Event
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Activate Event
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch Event
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});