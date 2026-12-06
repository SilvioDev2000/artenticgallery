'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Icon } from '@/components/icon'
import { InstallButton } from '@/components/pwa/install-button'
import { Card, PageHeader, buttonClass } from '@/components/ui-kit'
import { AGE_RATINGS } from '@/lib/seed'
import { actions, ratingIndex, useAppState, useIsHydrated } from '@/lib/store'
import type { AgeRating } from '@/lib/types'
import { cn } from '@/lib/utils'

const inputClass =
  'min-h-11 w-full rounded-md border border-border bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface outline-none focus:border-primary'

export function ProfileView() {
  const hydrated = useIsHydrated()
  const { profile, favorites, userArtworks } = useAppState()
  const [form, setForm] = useState({ name: '', email: '', bio: '' })
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (hydrated) setForm({ name: profile.name, email: profile.email, bio: profile.bio })
  }, [hydrated, profile.name, profile.email, profile.bio])

  const setRating = (r: AgeRating) => {
    if (ratingIndex(r) >= ratingIndex('18') && !profile.adultConfirmed) {
      if (!confirm('Conteúdo 18+ pode conter nudez artística e temas sensíveis. Você confirma ter 18 anos ou mais?')) return
      actions.updateProfile({ maxRating: r, adultConfirmed: true })
      return
    }
    actions.updateProfile({ maxRating: r })
  }

  return (
    <div className="flex flex-col gap-gutter-lg">
      <PageHeader title="Meu perfil" description="Seus dados ficam salvos apenas neste dispositivo." />

      <div className="grid gap-gutter-lg lg:grid-cols-2">
        <Card className="flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <span className="flex size-14 items-center justify-center rounded-full bg-surface-container-high font-headline text-headline-md text-on-surface">
              {(form.name || 'V').charAt(0).toUpperCase()}
            </span>
            <div>
              <p className="font-title text-title-lg text-on-surface">{form.name || 'Visitante'}</p>
              <p className="font-body text-body-md text-on-surface-variant">
                {userArtworks.length} obra{userArtworks.length === 1 ? '' : 's'} enviada{userArtworks.length === 1 ? '' : 's'} · {favorites.length} favorito{favorites.length === 1 ? '' : 's'}
              </p>
            </div>
          </div>
          <form
            className="flex flex-col gap-gutter-md"
            onSubmit={(e) => {
              e.preventDefault()
              actions.updateProfile({ name: form.name.trim(), email: form.email.trim(), bio: form.bio.trim() })
              setSaved(true)
              setTimeout(() => setSaved(false), 1800)
            }}
          >
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="p-name" className="font-label text-label-lg text-on-surface">Nome artístico</label>
              <input id="p-name" className={inputClass} value={form.name} maxLength={60} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="p-email" className="font-label text-label-lg text-on-surface">E-mail</label>
              <input id="p-email" type="email" className={inputClass} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="p-bio" className="font-label text-label-lg text-on-surface">Bio</label>
              <textarea id="p-bio" rows={3} className={cn(inputClass, 'leading-relaxed')} value={form.bio} maxLength={300} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
            </div>
            <button type="submit" className={buttonClass.primary}>
              <Icon name={saved ? 'check' : 'save'} size={18} />
              {saved ? 'Salvo' : 'Salvar perfil'}
            </button>
          </form>
        </Card>

        <div className="flex flex-col gap-gutter-lg">
          <Card className="flex flex-col gap-gutter-md">
            <section id="protecao" aria-labelledby="protecao-title" className="flex scroll-mt-24 flex-col gap-gutter-md">
              <header className="flex flex-col gap-gutter-xs">
                <h2 id="protecao-title" className="flex items-center gap-gutter-xs font-title text-title-lg text-on-surface">
                  <Icon name="verified_user" className="text-success" />
                  Proteção etária
                </h2>
                <p className="text-pretty font-body text-body-md text-on-surface-variant">
                  Obras com classificação acima do limite escolhido ficam ocultas na galeria, busca e favoritos.
                </p>
              </header>
              <div role="radiogroup" aria-label="Classificação máxima" className="grid grid-cols-3 gap-gutter-xs sm:grid-cols-6">
                {AGE_RATINGS.map((r) => {
                  const active = profile.maxRating === r.value
                  return (
                    <button
                      key={r.value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setRating(r.value)}
                      className={cn('min-h-11 rounded-md font-label text-label-lg transition-colors', active ? 'bg-primary text-on-primary' : 'border border-border bg-surface text-on-surface hover:bg-surface-container')}
                    >
                      {r.short}
                    </button>
                  )
                })}
              </div>
              <p className="font-body text-label-md text-on-surface-variant">
                {AGE_RATINGS.find((r) => r.value === profile.maxRating)?.label}
              </p>
            </section>
          </Card>

          <Card className="flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-lg text-on-surface">Aplicativo</h2>
            <p className="font-body text-body-md text-on-surface-variant">Instale no celular para acesso rápido, tela cheia e uso offline.</p>
            <InstallButton variant="block" />
            <div className="grid grid-cols-2 gap-gutter-sm">
              <Link href="/painel" className={buttonClass.secondary}>Meu painel</Link>
              <Link href="/favoritos" className={buttonClass.secondary}>Favoritos</Link>
            </div>
            <button
              type="button"
              onClick={() => confirm('Apagar todos os dados locais (perfil, obras enviadas e favoritos)?') && actions.resetAll()}
              className={buttonClass.danger}
            >
              <Icon name="restart_alt" size={18} />
              Restaurar dados do app
            </button>
          </Card>
        </div>
      </div>
    </div>
  )
}
