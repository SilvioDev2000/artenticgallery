'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { AgeTag, ArtworkCard, FavoriteButton } from '@/components/art/artwork-card'
import { ArtistAvatar } from '@/components/art/artist-row'
import { CertificateCard } from '@/components/art/certificate-card'
import { Icon } from '@/components/icon'
import { EmptyState, buttonClass } from '@/components/ui-kit'
import { categoryLabel } from '@/lib/format'
import { isAllowed, ratingShort, useAppState, useArtist, useArtwork, useIsHydrated, usePublicArtworks } from '@/lib/store'

const EVIDENCE_ICON = { esboco: 'draw', processo: 'photo_library', video: 'videocam', material: 'inventory_2', outro: 'attach_file' }

export function ArtworkDetailView({ id }: { id: string }) {
  const router = useRouter()
  const hydrated = useIsHydrated()
  const artwork = useArtwork(id)
  const artist = useArtist(artwork?.artistId)
  const { profile } = useAppState()
  const { visible } = usePublicArtworks()

  if (!artwork) {
    if (!hydrated) return null
    return (
      <EmptyState
        icon="image_not_supported"
        title="Obra não encontrada"
        body="Ela pode ter sido removida ou o link está incorreto."
        action={<Link href="/explorar" className={buttonClass.primary}>Explorar acervo</Link>}
      />
    )
  }

  if (artwork.status !== 'certificada') {
    return (
      <EmptyState
        icon="hourglass_top"
        title="Obra ainda não publicada"
        body="Esta obra está em análise pela curadoria e só aparece publicamente após a emissão do certificado."
        action={<Link href="/painel" className={buttonClass.primary}>Ver meu painel</Link>}
      />
    )
  }

  if (!isAllowed(artwork, profile.maxRating)) {
    return (
      <EmptyState
        icon="shield"
        title={`Conteúdo classificado para ${ratingShort(artwork.ageRating)}`}
        body={`Sua proteção etária está configurada para ${ratingShort(profile.maxRating)}. Ajuste no seu perfil para visualizar esta obra.`}
        action={<Link href="/perfil#protecao" className={buttonClass.primary}>Ajustar proteção</Link>}
      />
    )
  }

  const share = async () => {
    const data = { title: artwork.title, text: `${artwork.title} — ${artist?.name}`, url: window.location.href }
    if (navigator.share) await navigator.share(data).catch(() => {})
    else await navigator.clipboard.writeText(data.url)
  }

  const related = visible.filter((a) => a.id !== artwork.id && (a.artistId === artwork.artistId || a.category === artwork.category)).slice(0, 4)

  return (
    <div className="flex flex-col gap-section">
      <button type="button" onClick={() => router.back()} className="-mb-gutter-xl inline-flex w-fit items-center gap-gutter-xs font-label text-label-lg text-on-surface-variant hover:text-on-surface">
        <Icon name="arrow_back" size={18} />
        Voltar
      </button>

      <div className="grid gap-gutter-xl lg:grid-cols-[1.1fr_1fr]">
        <figure className="relative overflow-hidden rounded-xl border border-border bg-surface-container animate-surface-enter">
          <img src={artwork.image} alt={`${artwork.title}, ${artwork.technique.toLowerCase()} por ${artist?.name}`} className="max-h-[75dvh] w-full object-contain" />
          <FavoriteButton id={artwork.id} className="absolute right-gutter-md top-gutter-md size-11" />
        </figure>

        <div className="flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex flex-wrap items-center gap-gutter-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-surface px-gutter-sm py-0.5 font-label text-label-sm text-on-surface ring-1 ring-border">
                <Icon name="verified" size={13} fill className="text-success" />
                100% humana
              </span>
              <span className="rounded-full bg-secondary-container px-gutter-sm py-0.5 font-label text-label-sm text-on-secondary-container">{categoryLabel(artwork.category)}</span>
              <AgeTag rating={artwork.ageRating} />
            </div>
            <h1 className="text-balance font-headline text-headline-lg-mobile text-on-background md:text-headline-lg">{artwork.title}</h1>
            <p className="font-body text-body-lg text-on-surface-variant">
              {artwork.technique} · {artwork.year} · {artwork.dimensions}
            </p>
          </div>

          {artist && (
            <Link href={`/artistas/${artist.id}`} className="flex items-center gap-gutter-md rounded-lg border border-border bg-surface p-gutter-md hover:bg-surface-container-low">
              <ArtistAvatar artist={artist} size={44} />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 font-title text-title-md text-on-surface">
                  {artist.name}
                  {artist.verified && <Icon name="verified" size={15} fill className="text-success" label="Verificado" />}
                </p>
                <p className="truncate font-body text-body-md text-on-surface-variant">{artist.discipline}</p>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant" />
            </Link>
          )}

          <p className="text-pretty font-body text-body-lg leading-relaxed text-on-surface">{artwork.description}</p>

          <section aria-labelledby="evidencias" className="flex flex-col gap-gutter-sm">
            <h2 id="evidencias" className="font-title text-title-md text-on-surface">Evidências de processo</h2>
            <ul className="flex flex-col gap-gutter-xs">
              {artwork.evidences.map((e) => (
                <li key={e.label} className="flex items-center gap-gutter-sm rounded-md bg-surface-container-low px-gutter-md py-gutter-sm ring-1 ring-border">
                  <Icon name={EVIDENCE_ICON[e.kind]} size={18} className="text-accent" />
                  <span className="font-body text-body-md text-on-surface">{e.label}</span>
                </li>
              ))}
            </ul>
          </section>

          <CertificateCard artwork={artwork} artist={artist} />

          <div className="grid grid-cols-2 gap-gutter-sm">
            <button type="button" onClick={share} className={buttonClass.secondary}>
              <Icon name="share" size={18} />
              Compartilhar
            </button>
            <Link href={`/verificar/${artwork.certificateCode}`} className={buttonClass.primary}>
              <Icon name="fact_check" size={18} />
              Validar
            </Link>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="relacionadas" className="flex flex-col gap-gutter-md">
          <h2 id="relacionadas" className="font-headline text-headline-lg-mobile text-on-background">Você também pode gostar</h2>
          <div className="grid grid-cols-2 gap-x-gutter-md gap-y-gutter-lg md:grid-cols-4">
            {related.map((a) => <ArtworkCard key={a.id} artwork={a} />)}
          </div>
        </section>
      )}
    </div>
  )
}
