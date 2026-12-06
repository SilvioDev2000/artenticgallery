'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useMemo, useState } from 'react'
import { ArtworkGrid } from '@/components/art/artwork-card'
import { Icon } from '@/components/icon'
import { EmptyState, FilterChips, PageHeader } from '@/components/ui-kit'
import { normalize } from '@/lib/format'
import { CATEGORIES } from '@/lib/seed'
import { ratingShort, useAppState, useArtists, usePublicArtworks } from '@/lib/store'
import type { Category } from '@/lib/types'

type Sort = 'recentes' | 'antigas' | 'titulo'

export function ExploreView() {
  const params = useSearchParams()
  const { visible, hiddenCount } = usePublicArtworks()
  const artists = useArtists()
  const { profile } = useAppState()
  const [q, setQ] = useState(params.get('q') ?? '')
  const [filter, setFilter] = useState<Category | 'todas'>((params.get('categoria') as Category) ?? 'todas')
  const [sort, setSort] = useState<Sort>('recentes')

  const results = useMemo(() => {
    const query = normalize(q.trim())
    const list = visible.filter((a) => {
      if (filter !== 'todas' && a.category !== filter) return false
      if (!query) return true
      const artist = artists.find((x) => x.id === a.artistId)
      return normalize(`${a.title} ${a.technique} ${a.description} ${artist?.name ?? ''}`).includes(query)
    })
    return list.sort((a, b) => {
      if (sort === 'titulo') return a.title.localeCompare(b.title, 'pt-BR')
      const d = new Date(a.certifiedAt ?? a.createdAt).getTime() - new Date(b.certifiedAt ?? b.createdAt).getTime()
      return sort === 'recentes' ? -d : d
    })
  }, [visible, filter, q, sort, artists])

  return (
    <div className="flex flex-col gap-gutter-md">
      <PageHeader title="Explorar acervo" description="Todas as obras certificadas como 100% humanas pela curadoria." />

      <form role="search" onSubmit={(e) => e.preventDefault()} className="flex min-h-11 items-center gap-gutter-sm rounded-full border border-border bg-surface px-gutter-md focus-within:border-primary">
        <Icon name="search" className="text-on-surface-variant" />
        <label htmlFor="explore-search" className="sr-only">Buscar no acervo</label>
        <input
          id="explore-search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Título, artista, técnica…"
          className="w-full bg-transparent font-body text-body-md text-on-surface outline-none placeholder:text-on-surface-variant"
        />
        {q && (
          <button type="button" onClick={() => setQ('')} aria-label="Limpar busca" className="text-on-surface-variant hover:text-on-surface">
            <Icon name="close" size={18} />
          </button>
        )}
      </form>

      <div className="flex flex-col gap-gutter-md md:flex-row md:items-center md:justify-between">
        <FilterChips
          label="Filtrar por categoria"
          options={CATEGORIES.map((c) => ({ value: c.value, label: c.label }))}
          value={filter}
          onChange={setFilter}
        />
        <label className="flex items-center gap-gutter-sm font-label text-label-md text-on-surface-variant">
          Ordenar
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="min-h-9 rounded-full border border-border bg-surface px-gutter-md font-label text-label-lg text-on-surface"
          >
            <option value="recentes">Mais recentes</option>
            <option value="antigas">Mais antigas</option>
            <option value="titulo">Título A–Z</option>
          </select>
        </label>
      </div>

      <div className="flex items-center justify-between font-label text-label-md text-on-surface-variant" aria-live="polite">
        <span>{results.length === 1 ? '1 obra' : `${results.length} obras`}</span>
        {hiddenCount > 0 && (
          <Link href="/perfil#protecao" className="inline-flex items-center gap-1 hover:text-on-surface">
            <Icon name="shield" size={14} />
            {hiddenCount} oculta{hiddenCount > 1 ? 's' : ''} pelo filtro {ratingShort(profile.maxRating)}
          </Link>
        )}
      </div>

      {results.length ? (
        <ArtworkGrid artworks={results} />
      ) : (
        <EmptyState icon="search_off" title="Nenhuma obra encontrada" body="Ajuste a busca ou escolha outra categoria." />
      )}
    </div>
  )
}
