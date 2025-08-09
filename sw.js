
const CACHE_NAME = 'prestige-properties-cache-v6'; // Bumped version
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon.svg',
  '/index.tsx',
  '/App.tsx',
  '/types.ts',
  '/contexts/AuthContext.tsx',
  '/contexts/NotificationContext.tsx',
  '/contexts/SiteContext.tsx',
  '/contexts/AppDataContext.tsx',
  '/services/geminiService.ts',
  '/data/users.ts',
  '/data/events.ts',
  '/components/icons.tsx',
  '/components/UniversalHeader.tsx',
  '/components/PropertyCard.tsx',
  '/components/ChatWindow.tsx',
  '/components/FileUploadModal.tsx',
  '/components/PropertyManagement.tsx',
  '/components/PropertyDocumentsModal.tsx',
  '/components/LiveChatManagement.tsx',
  '/components/BroadcastManagement.tsx',
  '/components/LogViewer.tsx',
  '/components/UserManagement.tsx',
  '/components/PerformanceMetrics.tsx',
  '/components/Footer.tsx',
  '/components/DreamHomeFinder.tsx',
  '/components/NotificationContainer.tsx',
  '/components/MyDocumentsModal.tsx',
  '/pages/CustomerDashboard.tsx',
  '/pages/AdminDashboard.tsx',
  '/pages/ITAdminDashboard.tsx',
  '/pages/TaskWorkflowPage.tsx',
  '/pages/PublicSite.tsx',
  '/pages/ErrorPage.tsx',
  '/pages/CalendarPage.tsx',
  'https://cdn.tailwindcss.com',
  'https://esm.sh/@google/genai@^1.13.0',
  'https://esm.sh/react-dom@^19.1.1/',
  'https://esm.sh/react@^19.1.1/',
  'https://esm.sh/react@^19.1.1',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        // Use addAll with a new Request object to bypass cache for network requests
        const requests = urlsToCache.map(url => new Request(url, {cache: 'reload'}));
        return cache.addAll(requests);
      }).catch(err => {
          console.error('Cache addAll failed:', err);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Cache hit - return response
        if (response) {
          return response;
        }
        // Not in cache - fetch from network
        return fetch(event.request);
      }
    )
  );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
