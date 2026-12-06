import { cn } from '@/lib/utils'

export function Icon({
  name,
  size = 20,
  fill = false,
  className,
  label,
}: {
  name: string
  size?: number
  fill?: boolean
  className?: string
  label?: string
}) {
  return (
    <span
      className={cn('material-symbols-outlined shrink-0 select-none', className)}
      style={{ fontSize: size, fontVariationSettings: fill ? "'FILL' 1" : "'FILL' 0" }}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
    >
      {name}
    </span>
  )
}
