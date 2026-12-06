'use client'

import Link from 'next/link'
import { Icon } from '@/components/icon'
import { actions, ratingShort, useAppState, useArtist } from '@/lib/store'
import type { Artwork } from '@/lib/types'
import { cn } from '@/lib/utils'

export function FavoriteButton({ id, className }: { id: string; className?: string }) {
  const { favorites } = useAppState()
  const fav = favorites.includes(id)
  return (
    <button
      type="button"
      aria-pressed={fav}
      aria-label={fav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        actions.toggleFavorite(id)
      }}
      className={cn(
        'flex size-9 items-center justify-center rounded-full bg-surface/90 backdrop-blur transition-colors duration-150 hover:bg-surface',
        fav ? 'text-accent' : 'text-on-surface',
        className,
      )}
    >
      <Icon name="favorite" size={18} fill={fav} />
    </button>
  )
}

export function AgeTag({ rating, className }: { rating: Artwork['ageRating']; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-gutter-sm py-0.5 font-label text-label-sm',
        rating === 'L' ? 'bg-success-container text-on-success-container' : 'bg-accent-container text-on-accent-container',
        className,
      )}
    >
      {ratingShort(rating)}
    </span>
  )
}

export function ArtworkCard({ artwork, priority = false }: { artwork: Artwork; priority?: boolean }) {
  const artist = useArtist(artwork.artistId)
  return (
    <article className="group relative flex flex-col gap-gutter-sm">
      <Link href={`/obra/${artwork.id}`} className="flex flex-col gap-gutter-sm">
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg border border-border bg-surface-container">
          <img
            src={artwork.image || '/placeholder.svg'}
            alt={`${artwork.title}, ${artwork.technique.toLowerCase()} por ${artist?.name ?? 'artista'}`}
            loading={priority ? 'eager' : 'lazy'}
            className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <span className="absolute left-gutter-sm top-gutter-sm inline-flex items-center gap-1 rounded-full bg-surface/90 px-gutter-sm py-1 font-label text-label-sm text-on-surface backdrop-blur">
            <Icon name="verified" size={13} fill className="text-success" />
            100% humana
          </span>
        </div>
        <div className="flex flex-col gap-0.5 pr-gutter-xs">
          <h3 className="line-clamp-1 font-title text-title-md text-on-surface">{artwork.title}</h3>
          <p className="line-clamp-1 font-body text-body-md text-on-surface-variant">{artist?.name}</p>
          <div className="flex items-center gap-gutter-xs pt-gutter-xs">
            <span className="line-clamp-1 font-label text-label-sm text-on-surface-variant">{artwork.technique}</span>
            <span aria-hidden className="text-outline">·</span>
            <AgeTag rating={artwork.ageRating} />
          </div>
        </div>
      </Link>
      <FavoriteButton id={artwork.id} className="absolute right-gutter-sm top-gutter-sm" />
    </article>
  )
}

export function ArtworkGrid({ artworks }: { artworks: Artwork[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-gutter-md gap-y-gutter-lg md:grid-cols-3 xl:grid-cols-4">
      {artworks.map((a, i) => (
        <ArtworkCard key={a.id} artwork={a} priority={i < 4} />
      ))}
    </div>
  )
}
