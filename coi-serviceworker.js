/*! coi-serviceworker v0.1.7 - Guido Zouffrey - MIT License */
(() => {
    const n = window.location;
    if ("serviceWorker" in navigator) {
        if (navigator.serviceWorker.controller) {
            navigator.serviceWorker.controller.postMessage({ type: "coepCredentialless" });
        } else {
            navigator.serviceWorker.register(n.href).then((e) => {
                e.addEventListener("updatefound", () => {
                    window.location.reload();
                });
            });
        }
    }
})();

if (typeof window === "undefined") {
    self.addEventListener("install", () => self.skipWaiting());
    self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
    self.addEventListener("fetch", (e) => {
        if (e.request.cache === "only-if-cached" && e.request.mode !== "same-origin") return;
        e.respondWith(
            fetch(e.request).then((r) => {
                if (r.status === 0) return r;
                const h = new Headers(r.headers);
                h.set("Cross-Origin-Embedder-Policy", "require-corp");
                h.set("Cross-Origin-Opener-Policy", "same-origin");
                return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
            })
        );
    });
}