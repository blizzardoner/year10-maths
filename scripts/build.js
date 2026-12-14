import { mkdir, copyFile, rm, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname } from 'node:path';

const assets = [
  'index.html',
  'styles.css',
  'app.js',
  'core.js',
  'diagrams.js',
  'data/curriculum.js',
  'data/lessons-ch1-2.js',
  'data/lessons-ch3-4.js',
  'data/lessons-ch5-6.js',
  'data/lessons-ch7-8.js',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png'
];

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });

const hash = createHash('sha256');
for (const name of assets) {
  const data = await readFile(name);
  hash.update(data);
  const dest = `dist/${name}`;
  await mkdir(dirname(dest), { recursive: true });
  await copyFile(name, dest);
}

const version = hash.digest('hex').slice(0, 12);
const sw = `const CACHE = 'y10-maths-${version}';
const ASSETS = ${JSON.stringify(['./', ...assets.map((n) => './' + n)])};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('y10-maths-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => cached || caches.match('./index.html') || Promise.reject(new Error('Offline')))
      )
  );
});
`;

await writeFile('dist/sw.js', sw);
console.log(`Built ${assets.length + 1} production assets in dist/; cache y10-maths-${version}`);
