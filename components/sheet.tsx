'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { Icon } from './icon'

/** Bottom sheet on mobile, centered dialog on desktop. Built on native <dialog> for focus trapping. */
export function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
      aria-label={title}
      className="m-0 mt-auto w-full max-w-none rounded-t-xl bg-surface p-0 text-on-surface shadow-sheet backdrop:bg-on-background/40 open:animate-surface-enter md:m-auto md:max-w-md md:rounded-xl"
    >
      <div className="flex max-h-[85dvh] flex-col">
        <header className="flex items-center justify-between gap-gutter-md border-b border-border px-gutter-lg py-gutter-md">
          <h2 className="font-title text-title-lg text-on-surface">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="flex size-10 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container"
          >
            <Icon name="close" />
          </button>
        </header>
        <div className="overflow-y-auto px-gutter-lg py-gutter-lg pb-safe">{children}</div>
      </div>
    </dialog>
  )
}
