import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Fira_Code, Manrope, Playfair } from 'next/font/google'
import { InstallProvider } from '@/components/pwa/install-provider'
import { AppShell } from '@/components/shell/app-shell'
import './globals.css'

const playfair = Playfair({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-playfair' })
const manrope = Manrope({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-manrope' })
const firaCode = Fira_Code({ subsets: ['latin'], weight: ['500'], variable: '--font-fira-code' })

export const metadata: Metadata = {
  title: { default: 'Human Art Gallery — Arte sem IA generativa', template: '%s · Human Art Gallery' },
  description:
    'Galeria de obras 100% humanas, certificadas por curadoria com hash SHA-256, QR Code de autenticidade e classificação etária.',
  applicationName: 'Human Art Gallery',
  manifest: '/manifest.webmanifest',
  appleWebApp: { capable: true, title: 'Human Art', statusBarStyle: 'default' },
  icons: {
    icon: [{ url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' }],
    apple: '/apple-icon.png',
  },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  themeColor: '#F7F7F5',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`bg-background ${playfair.variable} ${manrope.variable} ${firaCode.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
        />
      </head>
      <body className="font-body antialiased">
        <InstallProvider>
          <AppShell>{children}</AppShell>
        </InstallProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
