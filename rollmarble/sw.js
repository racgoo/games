// 또르르 구슬 정렬 오프라인 캐시 (scripts/vite-pwa.ts가 빌드 때 만들어요)
const CACHE = 'rollmarble-04b21f5e4d61';
const FILES = ["./","assets/gen.worker-Ci_xT4NH.js","assets/index-CsHsftTD.js","assets/index-Dd7F2R7I.css","assets/jua-korean-400-normal-Dr8ebh5I.woff","assets/jua-korean-400-normal-WRlc2lCz.woff2","assets/jua-latin-400-normal-B0wF3VKp.woff2","assets/jua-latin-400-normal-DW1ANaNr.woff","assets/sunflower-korean-500-normal-BVMj6GtL.woff","assets/sunflower-korean-500-normal-RBRxhtzJ.woff2","assets/sunflower-latin-500-normal-BvAopuDM.woff2","assets/sunflower-latin-500-normal-DIAs408l.woff","icon.svg","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","index.html","manifest.webmanifest"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('rollmarble-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(req).catch(() => (req.mode === 'navigate' ? caches.match('./') : Response.error()));
    }),
  );
});
