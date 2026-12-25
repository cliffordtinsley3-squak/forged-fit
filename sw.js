// Offline support. Only handles same-origin GET requests; never touches anything else.
const CACHE = "fit-e93d40299505";
const ASSETS = [
  "./",
  "./apple-touch-icon.png",
  "./assets/bebas-neue-latin-400-normal-9mHNbWWO.woff2",
  "./assets/ibm-plex-mono-latin-400-normal-B6RhGwqP.woff2",
  "./assets/ibm-plex-mono-latin-600-normal-BIgdCK9e.woff2",
  "./assets/ibm-plex-sans-latin-400-normal-CDDApCn2.woff2",
  "./assets/ibm-plex-sans-latin-600-normal-CuJfVYMP.woff2",
  "./assets/index-91549692.js",
  "./assets/style-a171875d.css",
  "./assets/easier-jumpjack-379dd487.svg",
  "./assets/easier-pushup-b8e5bf59.svg",
  "./assets/easier-squat-ecfe5265.svg",
  "./assets/easier-plank-b8aca6a3.svg",
  "./assets/easier-lunge-728a0bf8.svg",
  "./assets/easier-glute-42532eac.svg",
  "./assets/easier-pike-f8c3ade5.svg",
  "./assets/easier-calf-bdb4026a.svg",
  "./assets/easier-mountain-fc30036c.svg",
  "./assets/easier-tricep-aebea162.svg",
  "./assets/easier-hinge-6984b71f.svg",
  "./assets/easier-superman-5832379f.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith("fit-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    // Try the network briefly so updates arrive, then fall back to the saved copy.
    e.respondWith(
      Promise.race([
        fetch(req),
        new Promise((_, rej) => setTimeout(() => rej(new Error("slow")), 3000)),
      ]).catch(() => caches.match("./index.html"))
    );
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
