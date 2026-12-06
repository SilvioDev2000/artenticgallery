'use client'

import { useState } from 'react'
import { Icon } from '@/components/icon'
import { formatDate } from '@/lib/format'
import { ratingShort } from '@/lib/store'
import type { Artist, Artwork } from '@/lib/types'
import { QrImage } from './qr-image'

export function CertificateCard({ artwork, artist }: { artwork: Artwork; artist?: Artist }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(artwork.hash)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <section aria-labelledby="certificado" className="flex flex-col gap-gutter-md rounded-lg border border-border bg-surface p-gutter-lg shadow-card">
      <header className="flex items-start justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <p className="inline-flex w-fit items-center gap-1 rounded-full bg-success-container px-gutter-sm py-0.5 font-label text-label-md text-on-success-container">
            <Icon name="verified" size={14} fill />
            Certificado válido
          </p>
          <h2 id="certificado" className="font-title text-title-lg text-on-surface">Certificado de autoria humana</h2>
          <p className="font-mono text-mono-sm text-on-surface-variant">{artwork.certificateCode}</p>
        </div>
      </header>

      <div className="flex flex-col gap-gutter-md sm:flex-row sm:items-center">
        <QrImage code={artwork.certificateCode} size={128} />
        <dl className="grid flex-1 grid-cols-2 gap-gutter-sm">
          <div>
            <dt className="font-label text-label-sm text-on-surface-variant">Artista</dt>
            <dd className="font-body text-body-md text-on-surface">{artist?.name}</dd>
          </div>
          <div>
            <dt className="font-label text-label-sm text-on-surface-variant">Emitido em</dt>
            <dd className="font-body text-body-md text-on-surface">{artwork.certifiedAt ? formatDate(artwork.certifiedAt) : '—'}</dd>
          </div>
          <div>
            <dt className="font-label text-label-sm text-on-surface-variant">Classificação</dt>
            <dd className="font-body text-body-md text-on-surface">{ratingShort(artwork.ageRating)}</dd>
          </div>
          <div>
            <dt className="font-label text-label-sm text-on-surface-variant">Evidências</dt>
            <dd className="font-body text-body-md text-on-surface">{artwork.evidences.length} anexadas</dd>
          </div>
        </dl>
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <p className="font-label text-label-sm text-on-surface-variant">Hash SHA-256 do arquivo original</p>
        <div className="flex items-center gap-gutter-sm rounded-md bg-surface-container p-gutter-sm">
          <code className="min-w-0 flex-1 break-all font-mono text-mono-sm text-on-surface">{artwork.hash}</code>
          <button
            type="button"
            onClick={copy}
            aria-label="Copiar hash"
            className="flex size-9 shrink-0 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
          >
            <Icon name={copied ? 'check' : 'content_copy'} size={18} />
          </button>
        </div>
        <span aria-live="polite" className="sr-only">{copied ? 'Hash copiado' : ''}</span>
      </div>
    </section>
  )
}
