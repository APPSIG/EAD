// Service Worker para Sistema EAD
const CACHE_NAME = 'ead-system-v1.0.0';
const STATIC_CACHE = 'ead-static-v1.0.0';
const DYNAMIC_CACHE = 'ead-dynamic-v1.0.0';

// Arquivos para cache estático
const STATIC_FILES = [
    '/',
    '/acesso.html',
    '/index.html',
    '/colaborador.html',
    '/config.js',
    '/manifest.json',
    '/styles/main.css',
    '/styles/dashboard.css',
    '/styles/components.css',
    '/styles/colaborador.css',
    '/js/data-manager.js',
    '/js/main.js',
    '/js/courses.js',
    '/js/users.js',
    '/js/reports.js',
    '/js/colaborador.js',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css',
    'https://cdn.jsdelivr.net/npm/chart.js'
];

// Instalação do Service Worker
self.addEventListener('install', (event) => {
    console.log('Service Worker instalando...');
    
    event.waitUntil(
        caches.open(STATIC_CACHE)
            .then((cache) => {
                console.log('Cache estático aberto');
                return cache.addAll(STATIC_FILES);
            })
            .then(() => {
                console.log('Arquivos em cache');
                return self.skipWaiting();
            })
            .catch((error) => {
                console.error('Erro ao instalar cache:', error);
            })
    );
});

// Ativação do Service Worker
self.addEventListener('activate', (event) => {
    console.log('Service Worker ativando...');
    
    event.waitUntil(
        caches.keys()
            .then((cacheNames) => {
                return Promise.all(
                    cacheNames.map((cacheName) => {
                        if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
                            console.log('Removendo cache antigo:', cacheName);
                            return caches.delete(cacheName);
                        }
                    })
                );
            })
            .then(() => {
                console.log('Service Worker ativado');
                return self.clients.claim();
            })
    );
});

// Interceptação de requisições
self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);
    
    // Estratégia para arquivos estáticos
    if (request.method === 'GET' && isStaticFile(url.pathname)) {
        event.respondWith(
            caches.match(request)
                .then((response) => {
                    if (response) {
                        return response;
                    }
                    
                    return fetch(request)
                        .then((fetchResponse) => {
                            if (fetchResponse.status === 200) {
                                const responseClone = fetchResponse.clone();
                                caches.open(DYNAMIC_CACHE)
                                    .then((cache) => {
                                        cache.put(request, responseClone);
                                    });
                            }
                            return fetchResponse;
                        })
                        .catch(() => {
                            // Fallback para páginas HTML
                            if (request.destination === 'document') {
                                return caches.match('/acesso.html');
                            }
                        });
                })
        );
    }
    
    // Estratégia para dados da API (simulada)
    else if (url.pathname.startsWith('/api/')) {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    if (response.status === 200) {
                        const responseClone = response.clone();
                        caches.open(DYNAMIC_CACHE)
                            .then((cache) => {
                                cache.put(request, responseClone);
                            });
                    }
                    return response;
                })
                .catch(() => {
                    // Retornar dados offline se disponível
                    return caches.match(request)
                        .then((response) => {
                            if (response) {
                                return response;
                            }
                            // Retornar dados padrão offline
                            return new Response(JSON.stringify({
                                offline: true,
                                message: 'Dados offline disponíveis',
                                timestamp: new Date().toISOString()
                            }), {
                                headers: { 'Content-Type': 'application/json' }
                            });
                        });
                })
        );
    }
});

// Verificar se é arquivo estático
function isStaticFile(pathname) {
    const staticExtensions = ['.html', '.css', '.js', '.json', '.png', '.jpg', '.jpeg', '.gif', '.svg', '.ico'];
    return staticExtensions.some(ext => pathname.endsWith(ext)) || 
           pathname === '/' || 
           pathname.startsWith('/styles/') || 
           pathname.startsWith('/js/') || 
           pathname.startsWith('/images/');
}

// Sincronização em background
self.addEventListener('sync', (event) => {
    if (event.tag === 'background-sync') {
        console.log('Sincronização em background iniciada');
        event.waitUntil(doBackgroundSync());
    }
});

// Função de sincronização em background
async function doBackgroundSync() {
    try {
        // Sincronizar dados offline com servidor
        const offlineData = await getOfflineData();
        if (offlineData && offlineData.length > 0) {
            console.log('Sincronizando dados offline:', offlineData.length, 'registros');
            // Aqui você implementaria a sincronização real com o servidor
        }
    } catch (error) {
        console.error('Erro na sincronização:', error);
    }
}

// Obter dados offline
async function getOfflineData() {
    const cache = await caches.open(DYNAMIC_CACHE);
    const requests = await cache.keys();
    const offlineData = [];
    
    for (const request of requests) {
        if (request.url.includes('/api/')) {
            const response = await cache.match(request);
            if (response) {
                const data = await response.json();
                offlineData.push(data);
            }
        }
    }
    
    return offlineData;
}

// Notificações push
self.addEventListener('push', (event) => {
    console.log('Push notification recebida');
    
    const options = {
        body: event.data ? event.data.text() : 'Nova notificação do sistema EAD',
        icon: '/images/pwa/icon-192x192.png',
        badge: '/images/pwa/badge-72x72.png',
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        },
        actions: [
            {
                action: 'explore',
                title: 'Ver cursos',
                icon: '/images/pwa/action-courses.png'
            },
            {
                action: 'close',
                title: 'Fechar',
                icon: '/images/pwa/action-close.png'
            }
        ]
    };
    
    event.waitUntil(
        self.registration.showNotification('Sistema EAD', options)
    );
});

// Clique em notificação
self.addEventListener('notificationclick', (event) => {
    console.log('Notificação clicada:', event.action);
    
    event.notification.close();
    
    if (event.action === 'explore') {
        event.waitUntil(
            clients.openWindow('/colaborador.html')
        );
    } else if (event.action === 'close') {
        // Apenas fechar a notificação
    } else {
        // Ação padrão - abrir a aplicação
        event.waitUntil(
            clients.openWindow('/acesso.html')
        );
    }
});

// Mensagens do cliente
self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
    
    if (event.data && event.data.type === 'GET_VERSION') {
        event.ports[0].postMessage({ version: CACHE_NAME });
    }
});

// Limpeza de cache antigo
self.addEventListener('periodicsync', (event) => {
    if (event.tag === 'cleanup-cache') {
        event.waitUntil(cleanupOldCache());
    }
});

async function cleanupOldCache() {
    const cache = await caches.open(DYNAMIC_CACHE);
    const requests = await cache.keys();
    const oneWeekAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
    
    for (const request of requests) {
        const response = await cache.match(request);
        if (response) {
            const dateHeader = response.headers.get('date');
            if (dateHeader) {
                const responseDate = new Date(dateHeader).getTime();
                if (responseDate < oneWeekAgo) {
                    await cache.delete(request);
                }
            }
        }
    }
}
