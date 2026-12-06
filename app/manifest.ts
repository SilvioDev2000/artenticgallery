import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Human Art Gallery',
    short_name: 'Human Art',
    description: 'Galeria de arte 100% humana com certificação de autenticidade e classificação etária.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#F7F7F5',
    theme_color: '#F7F7F5',
    lang: 'pt-BR',
    categories: ['art', 'lifestyle'],
    icons: [
      { src: '/icon-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Escanear QR Code', url: '/qr', icons: [{ src: '/icon-192x192.png', sizes: '192x192' }] },
      { name: 'Certificar obra', url: '/enviar', icons: [{ src: '/icon-192x192.png', sizes: '192x192' }] },
    ],
  }
}
