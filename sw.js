/* Yoquedoo · service worker mínimo.
   Su trabajo es que Chrome reconozca Yoquedoo como app instalable
   («Instalar aplicación» / «Añadir a pantalla de inicio»).
   IMPORTANTE: este archivo tiene que servirse desde la raíz del sitio
   como /sw.js (en Netlify, junto a index.html). Si se queda dentro de
   assets/ no puede controlar la página principal.
   No cachea la app ni los datos: cada visita carga la versión nueva. */
self.addEventListener("install", function (event) {
  self.skipWaiting();
});
self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});
self.addEventListener("fetch", function (event) {
  /* Solo navegaciones: red primero, sin guardar copias viejas.
     El resto (Supabase, fotos, vídeos) pasa directo sin tocar. */
  if (event.request.mode === "navigate") {
    event.respondWith(fetch(event.request));
  }
});
