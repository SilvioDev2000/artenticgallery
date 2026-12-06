'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Icon } from '@/components/icon'
import { EmptyState, FilterChips, PageHeader, buttonClass } from '@/components/ui-kit'
import { formatRelative } from '@/lib/format'
import { actions, ratingShort, useAppState, useIsHydrated } from '@/lib/store'
import type { ArtworkStatus } from '@/lib/types'
import { cn } from '@/lib/utils'

const STATUS: Record<ArtworkStatus, { label: string; icon: string; className: string }> = {
  em_analise: { label: 'Em análise', icon: 'hourglass_top', className: 'bg-accent-container text-on-accent-container' },
  certificada: { label: 'Certificada', icon: 'verified', className: 'bg-success-container text-on-success-container' },
  recusada: { label: 'Recusada', icon: 'block', className: 'bg-error-container text-on-error-container' },
}

export function DashboardView() {
  const hydrated = useIsHydrated()
  const { userArtworks } = useAppState()
  const [filter, setFilter] = useState<ArtworkStatus | 'todas'>('todas')
  const list = userArtworks.filter((a) => filter === 'todas' || a.status === filter)
  const count = (s: ArtworkStatus) => userArtworks.filter((a) => a.status === s).length

  return (
    <div className="flex flex-col gap-gutter-lg">
      <PageHeader
        title="Meu painel"
        description="Acompanhe suas obras enviadas e o andamento da curadoria."
        action={
          <Link href="/enviar" className={buttonClass.primary}>
            <Icon name="add" size={18} />
            Nova obra
          </Link>
        }
      />

      <div className="grid grid-cols-3 gap-gutter-sm">
        {(['em_analise', 'certificada', 'recusada'] as ArtworkStatus[]).map((s) => (
          <div key={s} className="flex flex-col gap-gutter-xs rounded-lg border border-border bg-surface p-gutter-md">
            <span className="font-label text-label-md text-on-surface-variant">{STATUS[s].label}</span>
            <span className="font-headline text-headline-md text-on-surface">{hydrated ? count(s) : '–'}</span>
          </div>
        ))}
      </div>

      <FilterChips
        label="Filtrar por status"
        value={filter}
        onChange={setFilter}
        options={[
          { value: 'todas', label: 'Todas' },
          { value: 'em_analise', label: 'Em análise' },
          { value: 'certificada', label: 'Certificadas' },
          { value: 'recusada', label: 'Recusadas' },
        ]}
      />

      {!hydrated ? null : list.length === 0 ? (
        <EmptyState
          icon="add_photo_alternate"
          title={userArtworks.length ? 'Nada neste filtro' : 'Você ainda não enviou obras'}
          body="Envie sua primeira obra com evidências do processo para receber o certificado de autoria humana."
          action={<Link href="/enviar" className={buttonClass.primary}>Certificar obra</Link>}
        />
      ) : (
        <ul className="flex flex-col gap-gutter-sm">
          {list.map((a) => {
            const st = STATUS[a.status]
            return (
              <li key={a.id} className="flex flex-col gap-gutter-md rounded-lg border border-border bg-surface p-gutter-md sm:flex-row sm:items-center">
                <div className="flex min-w-0 flex-1 items-center gap-gutter-md">
                  <img src={a.image} alt="" className="size-16 shrink-0 rounded-md border border-border object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-title text-title-md text-on-surface">{a.title}</p>
                    <p className="truncate font-body text-body-md text-on-surface-variant">
                      {a.technique} · {ratingShort(a.ageRating)} · enviada {formatRelative(a.createdAt)}
                    </p>
                    <span className={cn('mt-gutter-xs inline-flex items-center gap-1 rounded-full px-gutter-sm py-0.5 font-label text-label-sm', st.className)}>
                      <Icon name={st.icon} size={13} />
                      {st.label}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-gutter-xs">
                  {a.status === 'em_analise' && (
                    <>
                      <button type="button" onClick={() => actions.reviewArtwork(a.id, true)} className={cn(buttonClass.primary, 'min-h-9 px-gutter-md')}>
                        <Icon name="gavel" size={16} />
                        Simular aprovação
                      </button>
                      <button type="button" onClick={() => actions.reviewArtwork(a.id, false)} className={cn(buttonClass.secondary, 'min-h-9 px-gutter-md')}>
                        Recusar
                      </button>
                    </>
                  )}
                  {a.status === 'certificada' && (
                    <Link href={`/obra/${a.id}`} className={cn(buttonClass.secondary, 'min-h-9 px-gutter-md')}>
                      <Icon name="workspace_premium" size={16} />
                      Ver certificado
                    </Link>
                  )}
                  <button
                    type="button"
                    aria-label={`Excluir ${a.title}`}
                    onClick={() => confirm(`Excluir “${a.title}”?`) && actions.deleteArtwork(a.id)}
                    className="flex size-9 items-center justify-center rounded-full text-on-surface-variant hover:bg-error-container hover:text-on-error-container"
                  >
                    <Icon name="delete" size={18} />
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
      {hydrated && count('em_analise') > 0 && (
        <p className="flex items-start gap-gutter-xs font-body text-label-md text-on-surface-variant">
          <Icon name="info" size={16} />
          Neste MVP a curadoria é simulada: use “Simular aprovação” para emitir o certificado e publicar a obra.
        </p>
      )}
    </div>
  )
}
