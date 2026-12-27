self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  // Permite que o app seja reconhecido como instalável (PWA)
});