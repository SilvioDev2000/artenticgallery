import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Icon } from './icon'

export function PageHeader({
  title,
  description,
  back,
  action,
}: {
  title: string
  description?: string
  back?: string
  action?: ReactNode
}) {
  return (
    <header className="flex flex-col gap-gutter-md pb-gutter-lg">
      {back && (
        <Link href={back} className="inline-flex w-fit items-center gap-gutter-xs font-label text-label-lg text-on-surface-variant hover:text-on-surface">
          <Icon name="arrow_back" size={18} />
          Voltar
        </Link>
      )}
      <div className="flex flex-wrap items-end justify-between gap-gutter-md">
        <div className="flex max-w-2xl flex-col gap-gutter-xs">
          <h1 className="text-balance font-headline text-headline-lg-mobile text-on-background md:text-headline-lg">{title}</h1>
          {description && <p className="text-pretty font-body text-body-lg text-on-surface-variant">{description}</p>}
        </div>
        {action}
      </div>
    </header>
  )
}

export function EmptyState({
  icon,
  title,
  body,
  action,
}: {
  icon: string
  title: string
  body: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center gap-gutter-md rounded-lg border border-dashed border-outline/40 bg-surface px-gutter-lg py-section text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-surface-container text-on-surface-variant">
        <Icon name={icon} size={24} />
      </span>
      <div className="flex flex-col gap-gutter-xs">
        <h2 className="font-title text-title-lg text-on-surface">{title}</h2>
        <p className="mx-auto max-w-sm text-pretty font-body text-body-md text-on-surface-variant">{body}</p>
      </div>
      {action}
    </div>
  )
}

export const buttonClass = {
  primary:
    'inline-flex min-h-11 items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-gutter-sm font-label text-label-lg text-on-primary transition-colors duration-150 hover:bg-primary-container disabled:opacity-50 disabled:pointer-events-none',
  secondary:
    'inline-flex min-h-11 items-center justify-center gap-gutter-sm rounded-full border border-border bg-surface px-gutter-lg py-gutter-sm font-label text-label-lg text-on-surface transition-colors duration-150 hover:bg-surface-container disabled:opacity-50 disabled:pointer-events-none',
  danger:
    'inline-flex min-h-11 items-center justify-center gap-gutter-sm rounded-full bg-error-container px-gutter-lg py-gutter-sm font-label text-label-lg text-on-error-container transition-colors duration-150 hover:bg-error hover:text-on-error',
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('rounded-lg border border-border bg-surface p-gutter-lg shadow-card', className)}>{children}</div>
}

export function FilterChips<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string }[]
  value: T
  onChange: (v: T) => void
  label: string
}) {
  return (
    <div role="group" aria-label={label} className="no-scrollbar -mx-page-margin flex gap-gutter-sm overflow-x-auto px-page-margin md:mx-0 md:px-0">
      {options.map((o) => {
        const selected = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(o.value)}
            className={cn(
              'min-h-9 shrink-0 rounded-full px-gutter-md font-label text-label-lg transition-colors duration-150',
              selected ? 'bg-primary text-on-primary' : 'border border-border bg-surface text-on-surface hover:bg-surface-container',
            )}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
