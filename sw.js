/* Guitar Slash Studio v2.0.1 — Offline-First Service Worker (PWA)
 * License: GNU GPLv3 | Author: Frank Kuempel
 * Caches App Shell, all classical guitar samples (./samples/manifest.json),
 * and all stage backgrounds (./assets/stage-bg/manifest.json) for 100% offline playback.
 */
'use strict';

const CACHE_NAME = 'gss-offline-v2.0.4';

const APP_SHELL_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './LICENSE',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './samples/manifest.json',
  './assets/stage-bg/manifest.json'
];

function encodeRelativePath(rawPath) {
  const clean = String(rawPath || '').replace(/^\.\//, '').replace(/^\/+/, '');
  return './' + clean.split('/').map(function (seg) {
    return seg === '.' || seg === '..' ? seg : encodeURIComponent(seg);
  }).join('/');
}

async function precacheUrl(cache, url) {
  try {
    const req = new Request(url, { cache: 'no-cache' });
    const resp = await fetch(req);
    if (resp && resp.ok) {
      await cache.put(url, resp);
      return true;
    }
  } catch (e) {
    // Einzelne fehlende Datei darf Installation nicht abbrechen
  }
  return false;
}

async function discoverDynamicAssets() {
  const urls = [];

  // 1. Alle Audio-Samples aus ./samples/manifest.json ermitteln
  try {
    const sResp = await fetch('./samples/manifest.json', { cache: 'no-cache' });
    if (sResp && sResp.ok) {
      const list = await sResp.json();
      if (Array.isArray(list)) {
        for (let i = 0; i < list.length; i++) {
          if (typeof list[i] === 'string' && list[i].indexOf('..') === -1 && !/^[a-z]+:/i.test(list[i])) {
            urls.push(encodeRelativePath(list[i]));
          }
        }
      }
    }
  } catch (e) {}

  // 2. Alle Bühnen-Hintergrundbilder aus ./assets/stage-bg/manifest.json ermitteln
  try {
    const bgResp = await fetch('./assets/stage-bg/manifest.json', { cache: 'no-cache' });
    if (bgResp && bgResp.ok) {
      const list = await bgResp.json();
      if (Array.isArray(list)) {
        for (let i = 0; i < list.length; i++) {
          const file = list[i] && typeof list[i].file === 'string' ? list[i].file : null;
          if (file && file.indexOf('..') === -1 && !/^[a-z]+:/i.test(file)) {
            urls.push(encodeRelativePath(file));
          }
        }
      }
    }
  } catch (e) {}

  return urls;
}

self.addEventListener('install', function (event) {
  event.waitUntil((async function () {
    const cache = await caches.open(CACHE_NAME);

    // App-Shell zuerst cachen
    await Promise.allSettled(APP_SHELL_URLS.map(function (u) {
      return precacheUrl(cache, u);
    }));

    // Alle Samples & Bühnenbilder in kontrollierten Batches cachen (ohne Abbruch bei Einzelfehlern)
    const dynamicUrls = await discoverDynamicAssets();
    const batchSize = 10;
    for (let i = 0; i < dynamicUrls.length; i += batchSize) {
      const slice = dynamicUrls.slice(i, i + batchSize);
      await Promise.allSettled(slice.map(function (u) {
        return precacheUrl(cache, u);
      }));
    }

    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    const keys = await caches.keys();
    await Promise.all(keys.map(function (k) {
      return k !== CACHE_NAME ? caches.delete(k) : Promise.resolve();
    }));
    await self.clients.claim();

    // Offene Tabs/PWA-Fenster über fertigen Offline-Cache informieren
    const cache = await caches.open(CACHE_NAME);
    const cachedKeys = await cache.keys();
    const clientList = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    clientList.forEach(function (client) {
      client.postMessage({
        type: 'GSS_OFFLINE_READY',
        cacheName: CACHE_NAME,
        cachedCount: cachedKeys.length
      });
    });
  })());
});

async function buildRangeResponse(cachedResponse, rangeHeader) {
  const buf = await cachedResponse.arrayBuffer();
  const total = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(rangeHeader || '');
  if (!m) return cachedResponse;

  const start = m[1] ? parseInt(m[1], 10) : 0;
  const end = m[2] ? Math.min(total - 1, parseInt(m[2], 10)) : (total - 1);
  if (isNaN(start) || isNaN(end) || start > end || start >= total) {
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': 'bytes */' + total }
    });
  }

  const sliced = buf.slice(start, end + 1);
  const headers = new Headers(cachedResponse.headers);
  headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + total);
  headers.set('Content-Length', String(sliced.byteLength));
  headers.set('Accept-Ranges', 'bytes');

  return new Response(sliced, {
    status: 206,
    statusText: 'Partial Content',
    headers: headers
  });
}

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/sw.js')) return;

  event.respondWith((async function () {
    const cache = await caches.open(CACHE_NAME);
    const rangeHeader = req.headers.get('range');
    const isHtmlNav = req.mode === 'navigate' || url.pathname === '/' || url.pathname.endsWith('/index.html');

    // HTML-Navigationen: Network-First mit Offline-Cache-Fallback (so werden Updates sofort aktiv!)
    if (isHtmlNav) {
      try {
        const netResp = await fetch(req, { cache: 'no-cache' });
        if (netResp && netResp.ok && netResp.status === 200) {
          cache.put('./index.html', netResp.clone()).catch(function () {});
          return netResp;
        }
      } catch (e) {}
      const cachedHtml = (await cache.match('./index.html')) || (await cache.match('./'));
      if (cachedHtml) return cachedHtml;
      return new Response('Offline', { status: 503, statusText: 'Offline' });
    }

    // Statische Assets (Samples, Bilder, Icons, Manifest): Cache-First mit Range-Support
    let cached = await cache.match(req, { ignoreSearch: false });
    if (!cached && url.search) {
      cached = await cache.match(url.origin + url.pathname);
    }

    if (cached) {
      if (rangeHeader) {
        return buildRangeResponse(cached, rangeHeader);
      }
      return cached;
    }

    // Netzwerk-Fallback mit dynamischem Nach-Caching
    try {
      const netResp = await fetch(req);
      if (netResp && netResp.ok && netResp.status === 200) {
        cache.put(req, netResp.clone()).catch(function () {});
      }
      return netResp;
    } catch (err) {
      return new Response('Offline', { status: 503, statusText: 'Offline' });
    }
  })());
});
