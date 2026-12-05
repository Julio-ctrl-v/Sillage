/* Service worker : l'appli fonctionne hors connexion et se met à jour quand le réseau est disponible.
   Changer VERSION à chaque publication pour forcer le renouvellement du cache.
   Aucune requête vers l'extérieur : tout est servi depuis le même site. */
const VERSION = "sillage-2026-12-05e";
const CORE = ["./", "./index.html", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png", "./icons/apple-touch-icon.png"];
/* Photos de la cohérence cardiaque : mises en cache une à une, sans bloquer l'installation si l'une manque */
const PHOTOS = [1, 2, 3, 4, 5].map(i => `./images/nature-${i}.jpg`);

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.addAll(CORE);
    await Promise.allSettled(PHOTOS.map(u => cache.add(u)));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

const timeout = ms => new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms));

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  if (new URL(req.url).origin !== self.location.origin) return;

  if (req.mode === "navigate") {              // page : réseau d'abord (mises à jour), cache si hors ligne
    e.respondWith((async () => {
      try {
        const fresh = await Promise.race([fetch(req), timeout(4000)]);
        if (fresh.ok) { const c = await caches.open(VERSION); c.put("./index.html", fresh.clone()).catch(() => {}); }
        return fresh;
      } catch (err) {
        return (await caches.match("./index.html")) || (await caches.match("./")) || Response.error();
      }
    })());
    return;
  }

  e.respondWith((async () => {                // fichiers : cache d'abord
    const hit = await caches.match(req);
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok) { const c = await caches.open(VERSION); c.put(req, res.clone()).catch(() => {}); }
      return res;
    } catch (err) {
      return Response.error();
    }
  })());
});
