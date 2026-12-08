/*! coi-serviceworker v0.1.7 - Guido Zouffrey - MIT License */
// coi-serviceworker.js (Versão Corrigida)
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
    navigator.serviceWorker.register('./coi-serviceworker.js').then(
        (registration) => {
            registration.addEventListener('updatefound', () => {
                window.location.reload();
            });
            // Recarrega se o worker já estiver ativo mas ainda não controlando a página
            if (registration.active && !navigator.serviceWorker.controller) {
                window.location.reload();
            }
        },
        (err) => {
            console.error('Falha ao registrar COI Service Worker:', err);
        }
    );
} else if (typeof self !== 'undefined' && 'ServiceWorkerGlobalScope' in self) {
    self.addEventListener('install', () => self.skipWaiting());
    self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
    self.addEventListener('fetch', (e) => {
        if (e.request.cache === 'only-if-cached' && e.request.mode !== 'same-origin') return;
        e.respondWith(
            fetch(e.request).then((r) => {
                if (r.status === 0) return r;
                const h = new Headers(r.headers);
                h.set('Cross-Origin-Embedder-Policy', 'require-corp');
                h.set('Cross-Origin-Opener-Policy', 'same-origin');
                return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
            })
        );
    });
}