'use client'

import Link from 'next/link'
import { CertificateCard } from '@/components/art/certificate-card'
import { Icon } from '@/components/icon'
import { EmptyState, buttonClass } from '@/components/ui-kit'
import { isAllowed, useAllArtworks, useAppState, useArtist, useIsHydrated } from '@/lib/store'

export function VerifyView({ code }: { code: string }) {
  const hydrated = useIsHydrated()
  const all = useAllArtworks()
  const { profile } = useAppState()
  const artwork = all.find((a) => a.certificateCode.toUpperCase() === code.toUpperCase())
  const artist = useArtist(artwork?.artistId)

  if (!hydrated) return null

  if (!artwork || artwork.status !== 'certificada') {
    return (
      <EmptyState
        icon="gpp_bad"
        title="Certificado não encontrado"
        body={`Não há certificado válido para o código ${code}. Desconfie de obras que apresentem este código.`}
        action={<Link href="/qr" className={buttonClass.primary}>Escanear outro</Link>}
      />
    )
  }

  const allowed = isAllowed(artwork, profile.maxRating)

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-gutter-lg animate-surface-enter">
      <div className="flex items-center gap-gutter-md rounded-lg bg-success-container p-gutter-md text-on-success-container">
        <Icon name="verified_user" size={28} fill />
        <div>
          <h1 className="font-title text-title-lg">Obra autêntica</h1>
          <p className="font-body text-body-md">Certificado emitido pela curadoria Human Art Gallery.</p>
        </div>
      </div>

      <div className="flex items-center gap-gutter-md">
        {allowed ? (
          <img src={artwork.image} alt={artwork.title} className="size-20 shrink-0 rounded-md border border-border object-cover" />
        ) : (
          <span className="flex size-20 shrink-0 items-center justify-center rounded-md bg-surface-container text-on-surface-variant">
            <Icon name="visibility_off" label="Imagem oculta pela proteção etária" />
          </span>
        )}
        <div className="min-w-0">
          <p className="font-headline text-headline-md text-on-background">{artwork.title}</p>
          <p className="font-body text-body-md text-on-surface-variant">{artist?.name} · {artwork.technique}</p>
        </div>
      </div>

      <CertificateCard artwork={artwork} artist={artist} />

      <div className="flex flex-col gap-gutter-sm sm:flex-row">
        {allowed && (
          <Link href={`/obra/${artwork.id}`} className={buttonClass.primary}>Ver obra completa</Link>
        )}
        <Link href="/qr" className={buttonClass.secondary}>
          <Icon name="qr_code_scanner" size={18} />
          Escanear outro
        </Link>
      </div>
    </div>
  )
}
