import Link from 'next/link'
import { Icon } from '@/components/icon'
import type { Artist } from '@/lib/types'

export function ArtistAvatar({ artist, size = 56 }: { artist: Artist; size?: number }) {
  if (!artist.avatar) {
    return (
      <span
        className="flex shrink-0 items-center justify-center rounded-full border border-border bg-surface-container-high font-headline text-on-surface"
        style={{ width: size, height: size, fontSize: size / 2.4 }}
        aria-hidden
      >
        {artist.name.charAt(0).toUpperCase()}
      </span>
    )
  }
  return (
    <img
      src={artist.avatar}
      alt={`Retrato de ${artist.name}`}
      width={size}
      height={size}
      className="shrink-0 rounded-full border border-border object-cover"
      style={{ width: size, height: size }}
    />
  )
}

export function ArtistRow({ artist, count }: { artist: Artist; count: number }) {
  return (
    <Link
      href={`/artistas/${artist.id}`}
      className="flex items-center gap-gutter-md rounded-lg border border-border bg-surface p-gutter-md transition-colors duration-150 hover:bg-surface-container-low"
    >
      <ArtistAvatar artist={artist} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-gutter-xs">
          <h3 className="truncate font-title text-title-md text-on-surface">{artist.name}</h3>
          {artist.verified && <Icon name="verified" size={16} fill className="text-success" label="Artista verificado" />}
        </div>
        <p className="truncate font-body text-body-md text-on-surface-variant">
          {artist.discipline.split(' e ')[0]} · {count} obra{count === 1 ? '' : 's'} certificada{count === 1 ? '' : 's'}
        </p>
      </div>
      <Icon name="chevron_right" className="text-on-surface-variant" />
    </Link>
  )
}
