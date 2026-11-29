/* Offline cache for «Сердце ангела». Bump VERSION when files change. */
const VERSION = 'angel-v6-0';
const FILES = [
  './', './index.html', './styles.css', './data.js', './chars.js', './scenes.js', './app.js', './manifest.webmanifest',
  './assets/icon.svg', './assets/icon-180.png',
  './assets/igor-angel-judge.jpg', './assets/igor-besties.jpg', './assets/igor-blue-birkin.jpg',
  './assets/igor-couture-lusya.jpg', './assets/igor-glam-critic.jpg', './assets/igor-hermes-box.jpg',
  './assets/igor-laugh.jpg', './assets/igor-paris-night.jpg', './assets/igor-pink-birkin.jpg',
  './assets/igor-unboxing-duo.jpg',
  './assets/svg/anketa-stack.svg', './assets/svg/aura-battle.svg', './assets/svg/auchan-cart.svg',
  './assets/svg/bouquet-park.svg', './assets/svg/burger.svg', './assets/svg/clock-paris.svg',
  './assets/svg/kholodenko-cards.svg', './assets/svg/lusya-sleeping.svg', './assets/svg/natal-chart.svg',
  './assets/svg/perfume-portrait.svg', './assets/svg/phone-screenshots.svg', './assets/svg/pilotka-medal.svg',
  './assets/svg/pirozhki.svg', './assets/svg/plastic-chairs.svg', './assets/svg/quilted-heart.svg',
  './assets/svg/ring-question.svg', './assets/svg/rose-final.svg', './assets/svg/sofa-blindfold.svg',
  './assets/svg/stage-bull.svg', './assets/svg/valerian.svg', './assets/svg/vertu-phone.svg',
  './assets/svg/vhs-2015.svg',
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => Promise.all(FILES.map((f) => c.add(f).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // network-first: fresh files whenever online, cached copy when offline
  e.respondWith(fetch(e.request).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })
    .then((hit) => hit || (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
