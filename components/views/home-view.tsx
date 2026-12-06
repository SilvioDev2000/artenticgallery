'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArtworkGrid } from '@/components/art/artwork-card'
import { ArtistRow } from '@/components/art/artist-row'
import { Icon } from '@/components/icon'
import { InstallBanner } from '@/components/pwa/install-button'
import { Card, EmptyState, FilterChips, buttonClass } from '@/components/ui-kit'
import { normalize } from '@/lib/format'
import { CATEGORIES } from '@/lib/seed'
import { ratingShort, useAppState, useArtists, usePublicArtworks } from '@/lib/store'
import type { Category } from '@/lib/types'

export function HomeView() {
  const { visible, hiddenCount } = usePublicArtworks()
  const artists = useArtists()
  const { profile } = useAppState()
  const [filter, setFilter] = useState<Category | 'todas'>('todas')
  const [q, setQ] = useState('')

  const results = useMemo(() => {
    const query = normalize(q.trim())
    return visible.filter((a) => {
      if (filter !== 'todas' && a.category !== filter) return false
      if (!query) return true
      const artist = artists.find((x) => x.id === a.artistId)
      return normalize(`${a.title} ${a.technique} ${artist?.name ?? ''}`).includes(query)
    })
  }, [visible, filter, q, artists])

  const countFor = (id: string) => visible.filter((a) => a.artistId === id).length

  return (
    <div className="flex flex-col gap-section">
      <section className="flex flex-col gap-gutter-lg animate-surface-enter">
        <div className="flex max-w-2xl flex-col gap-gutter-sm">
          <p className="inline-flex w-fit items-center gap-gutter-xs rounded-full bg-accent-container px-gutter-sm py-1 font-label text-label-md text-on-accent-container">
            <Icon name="draw" size={14} />
            Curadoria anti-IA
          </p>
          <h1 className="text-balance font-display text-display-lg-mobile text-on-background md:text-display-lg">
            Arte feita por mãos humanas, com autoria comprovada.
          </h1>
          <p className="text-pretty font-body text-body-lg text-on-surface-variant">
            Cada obra passa por curadoria, recebe certificado com hash SHA-256 e classificação etária antes de entrar na galeria.
          </p>
        </div>
        <InstallBanner />
      </section>

      <section aria-labelledby="galeria" className="flex flex-col gap-gutter-md">
        <div className="flex items-end justify-between gap-gutter-md">
          <h2 id="galeria" className="font-headline text-headline-lg-mobile text-on-background md:text-headline-md">
            Galeria em destaque
          </h2>
          <Link href="/explorar" className="inline-flex items-center gap-1 font-label text-label-lg text-on-surface-variant hover:text-on-surface">
            Ver tudo
            <Icon name="arrow_forward" size={16} />
          </Link>
        </div>

        <form role="search" onSubmit={(e) => e.preventDefault()} className="flex min-h-11 items-center gap-gutter-sm rounded-full border border-border bg-surface px-gutter-md focus-within:border-primary lg:hidden">
          <Icon name="search" className="text-on-surface-variant" />
          <label htmlFor="home-search" className="sr-only">Buscar obras, artistas ou técnicas</label>
          <input
            id="home-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar obras, artistas ou técnicas"
            className="w-full bg-transparent font-body text-body-md text-on-surface outline-none placeholder:text-on-surface-variant"
          />
        </form>

        <FilterChips
          label="Filtrar por categoria"
          options={CATEGORIES.map((c) => ({ value: c.value, label: c.label }))}
          value={filter}
          onChange={setFilter}
        />

        <div className="flex items-center justify-between font-label text-label-md text-on-surface-variant" aria-live="polite">
          <span>{results.length === 1 ? '1 obra' : `${results.length} obras`}</span>
          {hiddenCount > 0 && (
            <Link href="/perfil#protecao" className="inline-flex items-center gap-1 hover:text-on-surface">
              <Icon name="shield" size={14} />
              {hiddenCount} oculta{hiddenCount > 1 ? 's' : ''} · filtro {ratingShort(profile.maxRating)}
            </Link>
          )}
        </div>

        {results.length ? (
          <ArtworkGrid artworks={results.slice(0, 8)} />
        ) : (
          <EmptyState icon="search_off" title="Nenhuma obra encontrada" body="Tente outra busca ou categoria." />
        )}
      </section>

      <div className="grid gap-section lg:grid-cols-[1fr_380px] lg:gap-gutter-xl">
        <section aria-labelledby="artistas" className="flex flex-col gap-gutter-md">
          <div className="flex items-end justify-between">
            <h2 id="artistas" className="font-headline text-headline-lg-mobile text-on-background md:text-headline-md">
              Artistas verificados
            </h2>
            <Link href="/artistas" className="inline-flex items-center gap-1 font-label text-label-lg text-on-surface-variant hover:text-on-surface">
              Todos
              <Icon name="arrow_forward" size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-gutter-sm md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {artists.slice(0, 4).map((artist) => (
              <ArtistRow key={artist.id} artist={artist} count={countFor(artist.id)} />
            ))}
          </div>
        </section>

        <section aria-labelledby="autenticidade" className="lg:pt-14">
          <Card className="flex flex-col gap-gutter-md">
            <header className="flex flex-col gap-gutter-xs">
              <h2 id="autenticidade" className="font-title text-title-lg text-on-surface">Consultar autenticidade</h2>
              <p className="text-pretty font-body text-body-md text-on-surface-variant">
                Escaneie o QR Code de uma obra física ou digital para validar seu certificado SHA-256 e classificação etária.
              </p>
            </header>
            <Link href="/qr" className={buttonClass.primary}>
              <Icon name="qr_code_scanner" size={18} />
              Escanear QR Code
            </Link>
          </Card>
        </section>
      </div>
    </div>
  )
}
