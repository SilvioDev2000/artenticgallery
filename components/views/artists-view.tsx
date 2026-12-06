'use client'

import Link from 'next/link'
import { ArtworkGrid } from '@/components/art/artwork-card'
import { ArtistAvatar, ArtistRow } from '@/components/art/artist-row'
import { Icon } from '@/components/icon'
import { EmptyState, PageHeader, buttonClass } from '@/components/ui-kit'
import { useArtist, useArtists, useIsHydrated, usePublicArtworks } from '@/lib/store'

export function ArtistsView() {
  const artists = useArtists()
  const { visible } = usePublicArtworks()
  return (
    <div>
      <PageHeader title="Artistas verificados" description="Cada artista teve identidade e processo criativo validados pela curadoria." />
      <div className="grid grid-cols-1 gap-gutter-sm md:grid-cols-2">
        {artists.map((a) => (
          <ArtistRow key={a.id} artist={a} count={visible.filter((w) => w.artistId === a.id).length} />
        ))}
      </div>
    </div>
  )
}

export function ArtistDetailView({ id }: { id: string }) {
  const hydrated = useIsHydrated()
  const artist = useArtist(id)
  const { visible } = usePublicArtworks()
  const works = visible.filter((w) => w.artistId === id)

  if (!artist) {
    if (!hydrated) return null
    return (
      <EmptyState
        icon="person_off"
        title="Artista não encontrado"
        body="Confira o link ou volte para a lista de artistas."
        action={<Link href="/artistas" className={buttonClass.primary}>Ver artistas</Link>}
      />
    )
  }

  return (
    <div className="flex flex-col gap-section">
      <Link href="/artistas" className="-mb-gutter-xl inline-flex w-fit items-center gap-gutter-xs font-label text-label-lg text-on-surface-variant hover:text-on-surface">
        <Icon name="arrow_back" size={18} />
        Artistas
      </Link>
      <header className="flex flex-col gap-gutter-lg rounded-xl border border-border bg-surface p-gutter-lg shadow-card md:flex-row md:items-center animate-surface-enter">
        <ArtistAvatar artist={artist} size={96} />
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="flex items-center gap-gutter-xs font-headline text-headline-lg-mobile text-on-background md:text-headline-lg">
            {artist.name}
            {artist.verified && <Icon name="verified" size={24} fill className="text-success" label="Artista verificado" />}
          </h1>
          <p className="font-label text-label-lg text-on-surface-variant">
            {artist.discipline}
            {artist.city && ` · ${artist.city}`}
          </p>
          {artist.bio && <p className="max-w-2xl text-pretty font-body text-body-lg text-on-surface">{artist.bio}</p>}
        </div>
      </header>
      <section aria-labelledby="obras" className="flex flex-col gap-gutter-md">
        <h2 id="obras" className="font-headline text-headline-lg-mobile text-on-background">
          Obras certificadas <span className="font-body text-body-lg text-on-surface-variant">({works.length})</span>
        </h2>
        {works.length ? (
          <ArtworkGrid artworks={works} />
        ) : (
          <EmptyState icon="image" title="Nenhuma obra visível" body="Não há obras compatíveis com seu filtro de classificação etária." />
        )}
      </section>
    </div>
  )
}
