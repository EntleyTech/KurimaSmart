// KurimaSmart Service Worker

const CACHE_NAME = 'kurimasmart-v1';
// This list includes all the necessary files for the app shell to work offline.
const URLS_TO_CACHE = [
    '/',
    '/index.html',
    // Scripts are resolved by the importmap, but we need to cache the source files.
    '/index.tsx',
    '/App.tsx',
    '/types.ts',
    '/constants.ts',
    '/hooks/useNavigation.ts',
    '/hooks/useChat.ts',
    '/hooks/useOnlineStatus.ts',
    '/services/geminiService.ts',
    '/components/Icon.tsx',
    '/components/Header.tsx',
    '/components/HomePage.tsx',
    '/components/Modal.tsx',
    '/components/WeatherPage.tsx',
    '/components/CalculatorsPage.tsx',
    '/components/FertilizerCalculatorPage.tsx',
    '/components/GestationCalculatorPage.tsx',
    '/components/LibraryPage.tsx',
    '/components/CropLibraryPage.tsx',
    '/components/AnimalLibraryPage.tsx',
    '/components/ContentPage.tsx',
    '/components/AiHelpPage.tsx',
    '/components/ConfirmationModal.tsx',
    '/components/OnboardingPage.tsx',
    '/components/OfflineNotification.tsx',
    '/components/PestIDPage.tsx',
    // External assets from CDNs and Google Fonts
    'https://cdn.tailwindcss.com',
    'https://unpkg.com/lucide@latest',
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
    // Caching importmap resources is tricky. The fetch event handler will cache them dynamically.
];

// Install event: cache the application shell.
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
        .then(cache => {
            console.log('Opened cache');
            // Use a Set to avoid duplicates and add them all.
            const uniqueUrls = [...new Set(URLS_TO_CACHE)];
            return cache.addAll(uniqueUrls).catch(err => {
                console.error('Failed to cache initial assets:', err);
            });
        })
    );
});

// Fetch event: handle requests
self.addEventListener('fetch', event => {
    const requestUrl = new URL(event.request.url);

    // For API calls, bypass the cache and go to the network directly.
    // This prevents CORS issues with the service worker intercepting these requests.
    if (
        requestUrl.hostname.endsWith('googleapis.com') ||
        requestUrl.hostname === 'api.open-meteo.com'
    ) {
        // Respond with a network request, bypassing the cache.
        event.respondWith(fetch(event.request));
        return;
    }

    // For all other requests (app shell, assets), use a cache-first strategy.
    event.respondWith(
        caches.match(event.request)
        .then(response => {
            // Cache hit - return the response from the cache
            if (response) {
                return response;
            }

            // Not in cache - fetch from the network
            return fetch(event.request).then(
                networkResponse => {
                    // If the fetch fails, or we get a bad response, we just return it.
                    // This will result in the browser's default offline page.
                    if (!networkResponse || networkResponse.status !== 200) {
                        return networkResponse;
                    }
                    
                    // IMPORTANT: Clone the response. A response is a stream and can only be consumed once.
                    // We need one for the browser and one for the cache.
                    const responseToCache = networkResponse.clone();

                    caches.open(CACHE_NAME)
                        .then(cache => {
                            // We don't cache POST requests or chrome-extension URLs.
                            if (event.request.method !== 'GET' || event.request.url.startsWith('chrome-extension://')) {
                                return;
                            }
                            cache.put(event.request, responseToCache);
                        });

                    return networkResponse;
                }
            ).catch(error => {
                console.log('Fetch failed; browser will show its offline page.', error);
                // Let the browser handle the failure for non-cached assets.
            });
        })
    );
});


// Activate event: clean up old caches.
self.addEventListener('activate', event => {
    const cacheWhitelist = [CACHE_NAME];
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheWhitelist.indexOf(cacheName) === -1) {
                        console.log('Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

// Push event: handle incoming push notifications.
self.addEventListener('push', event => {
    const data = event.data ? event.data.json() : { title: 'KurimaSmart Alert', body: 'Weather conditions have changed. Check the app for details.' };
    const title = data.title;
    const options = {
        body: data.body,
        icon: '/logo.png', // You should add a logo.png to your assets
        badge: '/badge.png', // And a badge.png
    };

    event.waitUntil(self.registration.showNotification(title, options));
});

// Notification click event: handle user clicking on a notification.
self.addEventListener('notificationclick', event => {
    event.notification.close(); // Close the notification

    // This looks for an existing window and focuses it.
    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
            for (let i = 0; i < clientList.length; i++) {
                let client = clientList[i];
                if (client.url === '/' && 'focus' in client) {
                    return client.focus();
                }
            }
            if (clients.openWindow) {
                return clients.openWindow('/');
            }
        })
    );
});