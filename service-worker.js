// Our Money intentionally does not cache pages or financial data.
// The PWA uses authenticated, live Supabase requests when online.
self.addEventListener('install', event => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
