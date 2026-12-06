'use client'

import { useState } from 'react'
import { Icon } from '@/components/icon'
import { cn } from '@/lib/utils'
import { useInstall } from './install-provider'

export function InstallButton({ variant = 'pill', className }: { variant?: 'pill' | 'block'; className?: string }) {
  const { isInstalled, install } = useInstall()
  if (isInstalled) return null

  if (variant === 'block') {
    return (
      <button
        type="button"
        onClick={install}
        className={cn(
          'inline-flex min-h-11 w-full items-center justify-center gap-gutter-sm rounded-full bg-accent px-gutter-lg font-label text-label-lg text-on-accent transition-colors duration-150 hover:bg-accent/85',
          className,
        )}
      >
        <Icon name="install_mobile" size={18} />
        Instalar app
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={install}
      className={cn(
        'inline-flex min-h-9 items-center gap-gutter-xs rounded-full bg-accent px-gutter-md font-label text-label-md text-on-accent transition-colors duration-150 hover:bg-accent/85',
        className,
      )}
    >
      <Icon name="install_mobile" size={16} />
      Instalar
    </button>
  )
}

export function InstallBanner() {
  const { isInstalled, install } = useInstall()
  const [dismissed, setDismissed] = useState(false)
  if (isInstalled || dismissed) return null

  return (
    <div
      role="region"
      aria-label="Instalar aplicativo"
      className="flex items-center gap-gutter-md rounded-lg bg-primary p-gutter-md text-on-primary animate-surface-enter"
    >
      <img src="/icon-192x192.png" alt="" className="size-10 rounded-sm" />
      <div className="min-w-0 flex-1">
        <p className="font-title text-title-md">Instale a galeria</p>
        <p className="font-body text-body-md text-on-primary/75">Use como app, com acesso offline aos certificados.</p>
      </div>
      <button
        type="button"
        onClick={install}
        className="inline-flex min-h-10 shrink-0 items-center gap-gutter-xs rounded-full bg-accent px-gutter-md font-label text-label-md text-on-accent"
      >
        <Icon name="download" size={16} />
        Instalar
      </button>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dispensar"
        className="flex size-8 shrink-0 items-center justify-center rounded-full text-on-primary/70 hover:text-on-primary"
      >
        <Icon name="close" size={18} />
      </button>
    </div>
  )
}
