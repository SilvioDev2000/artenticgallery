'use client'

import Link from 'next/link'
import { Icon } from '@/components/icon'
import { Sheet } from '@/components/sheet'
import { useAppState } from '@/lib/store'
import { formatRelative } from '@/lib/format'

export function NotificationsSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { notifications } = useAppState()
  return (
    <Sheet open={open} onClose={onClose} title="Notificações">
      {notifications.length === 0 ? (
        <p className="py-gutter-lg text-center font-body text-body-md text-on-surface-variant">Nenhuma notificação por enquanto.</p>
      ) : (
        <ul className="flex flex-col gap-gutter-sm">
          {notifications.map((n) => {
            const content = (
              <div className="flex items-start gap-gutter-md rounded-md border border-border bg-surface-container-low p-gutter-md">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-container text-on-accent-container">
                  <Icon name="notifications" size={16} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-title text-title-md text-on-surface">{n.title}</p>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">{n.body}</p>
                  <p className="mt-gutter-xs font-label text-label-sm text-on-surface-variant">{formatRelative(n.createdAt)}</p>
                </div>
              </div>
            )
            return (
              <li key={n.id}>
                {n.href ? (
                  <Link href={n.href} onClick={onClose} className="block transition-opacity hover:opacity-80">
                    {content}
                  </Link>
                ) : (
                  content
                )}
              </li>
            )
          })}
        </ul>
      )}
    </Sheet>
  )
}
