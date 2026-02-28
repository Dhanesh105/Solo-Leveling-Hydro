// A simple Service Worker to satisfy PWA install requirements
self.addEventListener('install', (event) => {
    console.log('[System] Service Worker Installed');
    self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
    // Leave empty for now. Required for the browser to recognize the PWA.
});