'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState, type ReactNode } from 'react'
import { Icon } from '@/components/icon'
import { InstallButton } from '@/components/pwa/install-button'
import { actions, ratingShort, useAppState } from '@/lib/store'
import { cn } from '@/lib/utils'
import { NotificationsSheet } from './notifications-sheet'

const SIDEBAR_LINKS = [
  { href: '/', label: 'Início', icon: 'home' },
  { href: '/explorar', label: 'Explorar', icon: 'explore' },
  { href: '/artistas', label: 'Artistas', icon: 'palette' },
  { href: '/enviar', label: 'Certificar obra', icon: 'add_circle' },
  { href: '/qr', label: 'Escanear QR Code', icon: 'qr_code_scanner' },
  { href: '/favoritos', label: 'Favoritos', icon: 'favorite' },
  { href: '/painel', label: 'Meu painel', icon: 'space_dashboard' },
  { href: '/perfil', label: 'Meu perfil', icon: 'person' },
]

const BOTTOM_LINKS = [
  { href: '/', label: 'Início', icon: 'home' },
  { href: '/explorar', label: 'Explorar', icon: 'explore' },
  { href: '/enviar', label: 'Enviar', icon: 'add_circle' },
  { href: '/qr', label: 'QR Code', icon: 'qr_code_scanner' },
  { href: '/perfil', label: 'Perfil', icon: 'person' },
]

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  if (href === '/explorar') return pathname.startsWith('/explorar') || pathname.startsWith('/obra')
  if (href === '/perfil')
    return ['/perfil', '/favoritos', '/painel'].some((p) => pathname.startsWith(p))
  if (href === '/qr') return pathname.startsWith('/qr') || pathname.startsWith('/verificar')
  return pathname.startsWith(href)
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-gutter-sm" aria-label="Human Art Gallery — início">
      <div className={cn('flex shrink-0 items-center justify-center rounded-full bg-primary font-headline text-on-primary', compact ? 'size-8 text-title-md' : 'size-10 text-title-lg')}>
        H
      </div>
      <div className="min-w-0">
        <p className="truncate font-title text-title-md leading-tight text-on-surface">Human Art Gallery</p>
        {!compact && <p className="font-label text-label-md text-on-surface-variant">Arte sem IA generativa</p>}
      </div>
    </Link>
  )
}

function AgeBadge() {
  const { profile } = useAppState()
  return (
    <Link
      href="/perfil#protecao"
      className="inline-flex min-h-8 items-center gap-gutter-xs rounded-full bg-success-container px-gutter-sm font-label text-label-md text-on-success-container"
      aria-label={`Proteção etária: ${ratingShort(profile.maxRating)}. Alterar`}
    >
      <Icon name="verified_user" size={14} fill />
      {ratingShort(profile.maxRating)}
    </Link>
  )
}

function BellButton({ onOpen }: { onOpen: () => void }) {
  const { notifications } = useAppState()
  const unread = notifications.filter((n) => !n.read).length
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={unread ? `Notificações, ${unread} não lidas` : 'Notificações'}
      className="relative flex size-10 items-center justify-center rounded-full text-on-surface transition-colors duration-150 hover:bg-surface-container"
    >
      <Icon name="notifications" size={22} />
      {unread > 0 && <span className="absolute right-2 top-2 size-2 rounded-full bg-accent ring-2 ring-surface" />}
    </button>
  )
}

function DesktopSearch() {
  const router = useRouter()
  const [q, setQ] = useState('')
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        router.push(`/explorar${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`)
      }}
      className="flex min-h-11 w-full max-w-md items-center gap-gutter-sm rounded-full border border-border bg-surface px-gutter-md transition-colors duration-150 focus-within:border-primary"
    >
      <Icon name="search" className="text-on-surface-variant" />
      <label htmlFor="desktop-search" className="sr-only">Buscar obras, artistas ou técnicas</label>
      <input
        id="desktop-search"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar obras, artistas ou técnicas"
        className="w-full bg-transparent font-body text-body-md text-on-surface outline-none placeholder:text-on-surface-variant"
      />
    </form>
  )
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const { profile } = useAppState()
  const [notifOpen, setNotifOpen] = useState(false)

  const openNotifications = () => {
    setNotifOpen(true)
    actions.markNotificationsRead()
  }

  return (
    <div className="flex min-h-dvh w-full bg-background">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col justify-between border-r border-border bg-surface p-gutter-lg lg:flex">
        <div className="flex flex-col gap-gutter-xl">
          <Brand />
          <nav aria-label="Menu principal" className="flex flex-col gap-gutter-xs">
            {SIDEBAR_LINKS.map((link) => {
              const active = link.href === '/perfil' ? pathname.startsWith('/perfil') : isActive(pathname, link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex items-center gap-gutter-sm rounded-md px-gutter-md py-gutter-sm font-label text-label-lg transition-colors duration-150',
                    active ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface',
                  )}
                >
                  <Icon name={link.icon} fill={active} />
                  {link.label}
                </Link>
              )
            })}
          </nav>
        </div>
        <div className="flex flex-col gap-gutter-md">
          <InstallButton variant="block" />
          <div className="flex flex-col gap-gutter-xs rounded-lg border border-border bg-surface-container-low p-gutter-md">
            <div className="flex items-center gap-gutter-xs text-on-surface">
              <Icon name="verified_user" size={18} className="text-success" />
              <span className="font-label text-label-md">Proteção ativa</span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              Exibindo obras compatíveis com classificação {ratingShort(profile.maxRating)}.
            </p>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 hidden items-center justify-between gap-gutter-lg border-b border-border bg-background/95 px-gutter-xl py-gutter-md backdrop-blur lg:flex">
          <DesktopSearch />
          <div className="flex items-center gap-gutter-sm">
            <AgeBadge />
            <BellButton onOpen={openNotifications} />
            <Link
              href="/perfil"
              aria-label="Meu perfil"
              className="flex size-10 items-center justify-center rounded-full bg-surface-container-high font-label text-label-lg text-on-surface"
            >
              {(profile.name || 'V').charAt(0).toUpperCase()}
            </Link>
          </div>
        </header>

        <header className="sticky top-0 z-30 flex items-center justify-between gap-gutter-sm border-b border-border bg-surface/95 px-page-margin py-gutter-sm backdrop-blur lg:hidden">
          <Brand compact />
          <div className="flex shrink-0 items-center gap-gutter-xs">
            <InstallButton />
            <AgeBadge />
            <BellButton onOpen={openNotifications} />
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-page-margin pb-28 pt-gutter-lg md:px-gutter-xl lg:pb-section lg:pt-gutter-xl">
          {children}
        </main>
      </div>

      <nav
        aria-label="Navegação principal"
        className="pb-safe fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 items-center border-t border-border bg-surface px-gutter-sm pt-gutter-xs lg:hidden"
      >
        {BOTTOM_LINKS.map((link) => {
          const active = isActive(pathname, link.href)
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex min-h-12 flex-col items-center justify-center gap-gutter-xs',
                active ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface',
              )}
            >
              <Icon name={link.icon} size={22} fill={active} />
              <span className="font-label text-label-sm">{link.label}</span>
            </Link>
          )
        })}
      </nav>

      <NotificationsSheet open={notifOpen} onClose={() => setNotifOpen(false)} />
    </div>
  )
}
