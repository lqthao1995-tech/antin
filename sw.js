// An Tín WMS – service worker: cho phép mở app khi mất mạng.
// Đổi số phiên bản khi cập nhật file để máy tải bản mới.
const V = 'antin-wms-v3';
const SHELL = ['./', './index.html', './logo.png', './favicon.png', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png', './data/seed.json', './firebase-config.js'];
// Chỉ lưu tệp của app và thư viện CDN; không đụng tới kết nối Firebase (đăng nhập, dữ liệu)
const CDN = ['fonts.googleapis.com', 'fonts.gstatic.com', 'unpkg.com', 'www.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin && !CDN.includes(u.hostname)) return;
  const page = r.mode === 'navigate' || u.pathname.endsWith('/index.html') || u.pathname.endsWith('/seed.json') || u.pathname.endsWith('/firebase-config.js');
  if (page) {
    // Trang chính & dữ liệu mẫu: ưu tiên mạng để luôn có bản mới, mất mạng thì dùng bản đã lưu
    e.respondWith(fetch(r).then(res => {
      const c = res.clone(); caches.open(V).then(x => x.put(r, c)); return res;
    }).catch(() => caches.match(r).then(m => m || caches.match('./index.html'))));
    return;
  }
  // Ảnh, biểu tượng, phông chữ, thư viện: dùng bản đã lưu, đồng thời cập nhật ngầm
  e.respondWith(caches.match(r).then(m => {
    const net = fetch(r).then(res => {
      if (res && (res.ok || res.type === 'opaque')) { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); }
      return res;
    }).catch(() => m);
    return m || net;
  }));
});
