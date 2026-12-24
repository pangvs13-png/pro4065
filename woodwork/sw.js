/* 통합 목조 계산기 - Service Worker (오프라인 지원) */
var CACHE_PREFIX = 'woodwork-calc-';
var CACHE_NAME = 'woodwork-calc-v1';
var PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png'
];

/* install: 정적 파일을 미리 캐시하고 바로 새 버전으로 전환 */
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(PRECACHE_URLS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

/* activate: 이 앱의 이전 버전 캐시만 지우고 바로 제어권을 잡음 (루트 pro4065-v1 캐시는 보존) */
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key.indexOf(CACHE_PREFIX) === 0 && key !== CACHE_NAME) { return caches.delete(key); }
        return null;
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

/* fetch: 캐시 우선, 없으면 네트워크 -> 성공하면 캐시에 저장 (완전 오프라인 대비) */
self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') { return; }
  if (new URL(req.url).origin !== self.location.origin) { return; }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (cached) {
      if (cached) { return cached; }
      return fetch(req).then(function (resp) {
        if (resp && resp.ok && resp.type === 'basic') {
          var copy = resp.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(req, copy);
          });
        }
        return resp;
      }).catch(function () {
        /* 오프라인이고 캐시에도 없을 때: 페이지 이동이면 index.html */
        if (req.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return Response.error();
      });
    })
  );
});
