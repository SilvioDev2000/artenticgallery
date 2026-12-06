'use client'

import Link from 'next/link'
import { ArtworkGrid } from '@/components/art/artwork-card'
import { EmptyState, PageHeader, buttonClass } from '@/components/ui-kit'
import { useAppState, useIsHydrated, usePublicArtworks } from '@/lib/store'

export function FavoritesView() {
  const hydrated = useIsHydrated()
  const { favorites } = useAppState()
  const { visible } = usePublicArtworks()
  const list = favorites.map((id) => visible.find((a) => a.id === id)).filter((a) => a !== undefined)

  return (
    <div>
      <PageHeader title="Favoritos" description="Obras que você salvou para rever. Ficam disponíveis mesmo offline." />
      {!hydrated ? null : list.length ? (
        <ArtworkGrid artworks={list} />
      ) : (
        <EmptyState
          icon="favorite"
          title="Nenhum favorito ainda"
          body="Toque no coração de uma obra para guardá-la aqui."
          action={<Link href="/explorar" className={buttonClass.primary}>Explorar acervo</Link>}
        />
      )}
    </div>
  )
}
