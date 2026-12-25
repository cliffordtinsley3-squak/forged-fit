// Offline support. Only handles same-origin GET requests; never touches anything else.
const CACHE = "fit-f3c6f2a78ae6";
const ASSETS = [
  "./",
  "./apple-touch-icon.png",
  "./assets/bebas-neue-latin-400-normal-9mHNbWWO.woff2",
  "./assets/ibm-plex-mono-latin-400-normal-B6RhGwqP.woff2",
  "./assets/ibm-plex-mono-latin-600-normal-BIgdCK9e.woff2",
  "./assets/ibm-plex-sans-latin-400-normal-CDDApCn2.woff2",
  "./assets/ibm-plex-sans-latin-600-normal-CuJfVYMP.woff2",
  "./assets/index-e4daf5f4.js",
  "./assets/style-47ca3bab.css",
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
  "./assets/move-jumpjack-8fd120a9.svg",
  "./assets/thumb-jumpjack-59a3d934.svg",
  "./assets/move-pushup-c49d902b.svg",
  "./assets/thumb-pushup-84b4ab67.svg",
  "./assets/move-squat-df522c02.svg",
  "./assets/thumb-squat-346d365b.svg",
  "./assets/move-plank-1fa10949.svg",
  "./assets/thumb-plank-caa52783.svg",
  "./assets/move-lunge-f54c2beb.svg",
  "./assets/thumb-lunge-9d95780d.svg",
  "./assets/move-glute-d8d16248.svg",
  "./assets/thumb-glute-27235057.svg",
  "./assets/move-pike-5fc8fac8.svg",
  "./assets/thumb-pike-0a79f695.svg",
  "./assets/move-calf-2f31ae03.svg",
  "./assets/thumb-calf-818b14e6.svg",
  "./assets/move-mountain-eaab003e.svg",
  "./assets/thumb-mountain-d741b516.svg",
  "./assets/move-tricep-ac6cd748.svg",
  "./assets/thumb-tricep-7b8b21b2.svg",
  "./assets/move-hinge-01cf944f.svg",
  "./assets/thumb-hinge-4d0a2782.svg",
  "./assets/move-superman-410a9a06.svg",
  "./assets/thumb-superman-4a9cc57e.svg",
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
