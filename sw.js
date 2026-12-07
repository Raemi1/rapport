// Rapport: Offline-Dienst. Version v57. Bei jeder neuen Version dieselbe Nummer in VERSION und in index.html ändern.
// Die Testversion im Ordner «test» hat ihren eigenen Dienst mit Namen «rapport-test-…»; dessen Speicher wird hier nie gelöscht.
const VERSION = "rapport-v57";
const PREFIX = "rapport-v";
const DATEIEN = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(DATEIEN.map((f) => new Request(f, { cache: "reload" })))));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIX) && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("message", (e) => {
  if (e.data === "skip") self.skipWaiting();
});
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(r, { ignoreSearch: true }).then((t) => t || (r.mode === "navigate" ? caches.match("index.html") : null) || fetch(r)),
  );
});
