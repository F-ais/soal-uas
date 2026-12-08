// Naikkan VERSION setiap kali index.html diubah, supaya pengguna mendapat banner "Versi baru tersedia".
const VERSION = 'v21';
const CACHE = 'soal-uas-' + VERSION;
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  // cache:'reload' = ambil langsung dari server, bukan dari cache HTTP browser.
  // skipWaiting = versi baru langsung dipakai, supaya HP yang masih memuat tampilan lama ikut pulih.
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  // Hapus cache lama yang berisi berkas aplikasi ini (apa pun namanya), kecuali cache versi sekarang.
  // Cache aplikasi lain di alamat yang sama tidak disentuh.
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k =>
        k.startsWith('soal-uas-')
          ? caches.delete(k)
          : caches.open(k).then(c => c.match('index.html')).then(hit => hit ? caches.delete(k) : null)
      )))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Hanya membaca dari cache versi ini (bukan caches.match, yang mencari di semua cache dan bisa menemukan versi lama).
  e.respondWith(
    caches.open(CACHE).then(c =>
      c.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
        if (res.ok) c.put(req, res.clone());
        return res;
      }).catch(() => req.mode === 'navigate' ? c.match('index.html') : Response.error()))
    )
  );
});
