'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useId, useState, type FormEvent } from 'react'
import { Icon } from '@/components/icon'
import { Card, PageHeader, buttonClass } from '@/components/ui-kit'
import { compressImage, generateCertificateCode, sha256Hex } from '@/lib/image'
import { AGE_RATINGS, CATEGORIES, ME_ID } from '@/lib/seed'
import { actions } from '@/lib/store'
import type { AgeRating, Category, Evidence } from '@/lib/types'
import { cn } from '@/lib/utils'

const EVIDENCE_OPTIONS: { kind: Evidence['kind']; label: string; icon: string }[] = [
  { kind: 'esboco', label: 'Esboços e estudos preliminares', icon: 'draw' },
  { kind: 'processo', label: 'Fotos do processo de criação', icon: 'photo_library' },
  { kind: 'video', label: 'Vídeo time-lapse da produção', icon: 'videocam' },
  { kind: 'material', label: 'Registro dos materiais utilizados', icon: 'inventory_2' },
]

const inputClass =
  'min-h-11 w-full rounded-md border border-border bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface outline-none transition-colors placeholder:text-on-surface-variant focus:border-primary'

function Field({ label, htmlFor, hint, children }: { label: string; htmlFor: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-gutter-xs">
      <label htmlFor={htmlFor} className="font-label text-label-lg text-on-surface">{label}</label>
      {children}
      {hint && <p className="font-body text-label-md text-on-surface-variant">{hint}</p>}
    </div>
  )
}

export function SubmitView() {
  const router = useRouter()
  const uid = useId()
  const [image, setImage] = useState<string>()
  const [hash, setHash] = useState<string>()
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState<string>()
  const [title, setTitle] = useState('')
  const [technique, setTechnique] = useState('')
  const [category, setCategory] = useState<Category>('pintura')
  const [rating, setRating] = useState<AgeRating>('L')
  const [year, setYear] = useState(String(new Date().getFullYear()))
  const [dimensions, setDimensions] = useState('')
  const [description, setDescription] = useState('')
  const [evidences, setEvidences] = useState<Evidence['kind'][]>([])
  const [declared, setDeclared] = useState(false)
  const [submitted, setSubmitted] = useState<string>()

  const onFile = async (file?: File) => {
    if (!file) return
    if (!file.type.startsWith('image/')) return setError('Envie um arquivo de imagem (JPG, PNG ou WEBP).')
    if (file.size > 15 * 1024 * 1024) return setError('A imagem deve ter no máximo 15 MB.')
    setError(undefined)
    setProcessing(true)
    try {
      const [digest, preview] = await Promise.all([sha256Hex(await file.arrayBuffer()), compressImage(file)])
      setHash(digest)
      setImage(preview)
    } catch {
      setError('Não foi possível processar a imagem.')
    } finally {
      setProcessing(false)
    }
  }

  const toggleEvidence = (k: Evidence['kind']) =>
    setEvidences((prev) => (prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]))

  const canSubmit = image && hash && title.trim() && technique.trim() && evidences.length > 0 && declared && !processing

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!canSubmit) {
      setError('Preencha os campos obrigatórios, marque ao menos uma evidência e confirme a declaração.')
      return
    }
    const id = `u-${crypto.randomUUID().slice(0, 8)}`
    try {
      actions.submitArtwork({
        id,
        title: title.trim(),
        artistId: ME_ID,
        technique: technique.trim(),
        category,
        ageRating: rating,
        image: image!,
        year: Number(year) || new Date().getFullYear(),
        dimensions: dimensions.trim() || 'Não informado',
        description: description.trim() || 'Sem descrição.',
        certificateCode: generateCertificateCode(),
        hash: hash!,
        evidences: evidences.map((k) => ({ kind: k, label: EVIDENCE_OPTIONS.find((o) => o.kind === k)!.label })),
        status: 'em_analise',
        createdAt: new Date().toISOString(),
      })
      setSubmitted(id)
    } catch {
      setError('Armazenamento do dispositivo cheio. Remova obras antigas no painel e tente novamente.')
    }
  }

  if (submitted) {
    return (
      <Card className="mx-auto flex max-w-lg flex-col items-center gap-gutter-md text-center animate-surface-enter">
        <span className="flex size-14 items-center justify-center rounded-full bg-success-container text-on-success-container">
          <Icon name="task_alt" size={28} />
        </span>
        <h1 className="font-headline text-headline-lg-mobile text-on-background">Obra enviada para curadoria</h1>
        <p className="text-pretty font-body text-body-md text-on-surface-variant">
          Registramos o hash SHA-256 do arquivo original. Acompanhe a análise no seu painel — você será notificado quando o certificado for emitido.
        </p>
        <code className="break-all rounded-md bg-surface-container p-gutter-sm font-mono text-mono-sm text-on-surface">{hash}</code>
        <div className="flex w-full flex-col gap-gutter-sm sm:flex-row">
          <Link href="/painel" className={cn(buttonClass.primary, 'flex-1')}>Ver painel</Link>
          <button type="button" onClick={() => window.location.reload()} className={cn(buttonClass.secondary, 'flex-1')}>
            Enviar outra
          </button>
        </div>
      </Card>
    )
  }

  return (
    <div>
      <PageHeader title="Certificar obra" description="Envie sua obra com evidências do processo criativo. A curadoria valida a autoria humana antes da publicação." />

      <form onSubmit={onSubmit} noValidate className="grid gap-gutter-xl lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="flex flex-col gap-gutter-md">
          <label
            htmlFor={`${uid}-file`}
            className={cn(
              'relative flex aspect-[4/5] cursor-pointer flex-col items-center justify-center gap-gutter-sm overflow-hidden rounded-xl border-2 border-dashed bg-surface text-center transition-colors',
              image ? 'border-transparent' : 'border-outline/40 hover:border-primary',
            )}
          >
            {image ? (
              <img src={image} alt="Pré-visualização da obra enviada" className="size-full object-cover" />
            ) : (
              <>
                <Icon name={processing ? 'progress_activity' : 'add_photo_alternate'} size={32} className={cn('text-on-surface-variant', processing && 'animate-spin')} />
                <span className="font-title text-title-md text-on-surface">{processing ? 'Processando…' : 'Selecionar imagem da obra'}</span>
                <span className="px-gutter-lg font-body text-body-md text-on-surface-variant">JPG, PNG ou WEBP até 15 MB</span>
              </>
            )}
            <input id={`${uid}-file`} type="file" accept="image/*" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} />
          </label>
          {image && (
            <label htmlFor={`${uid}-file`} className={cn(buttonClass.secondary, 'cursor-pointer')}>
              <Icon name="sync" size={18} />
              Trocar imagem
            </label>
          )}
          {hash && (
            <div className="flex flex-col gap-gutter-xs rounded-md bg-surface-container p-gutter-md">
              <span className="flex items-center gap-1 font-label text-label-md text-on-surface-variant">
                <Icon name="fingerprint" size={16} />
                Hash SHA-256 gerado no dispositivo
              </span>
              <code className="break-all font-mono text-mono-sm text-on-surface">{hash}</code>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-gutter-lg">
          <Field label="Título *" htmlFor={`${uid}-title`}>
            <input id={`${uid}-title`} className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={80} />
          </Field>

          <div className="grid gap-gutter-md sm:grid-cols-2">
            <Field label="Técnica *" htmlFor={`${uid}-tech`}>
              <input id={`${uid}-tech`} className={inputClass} placeholder="Ex.: Óleo sobre tela" value={technique} onChange={(e) => setTechnique(e.target.value)} required maxLength={60} />
            </Field>
            <Field label="Categoria" htmlFor={`${uid}-cat`}>
              <select id={`${uid}-cat`} className={inputClass} value={category} onChange={(e) => setCategory(e.target.value as Category)}>
                {CATEGORIES.filter((c) => c.value !== 'todas').map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </Field>
            <Field label="Ano" htmlFor={`${uid}-year`}>
              <input id={`${uid}-year`} className={inputClass} inputMode="numeric" value={year} onChange={(e) => setYear(e.target.value.replace(/\D/g, '').slice(0, 4))} />
            </Field>
            <Field label="Dimensões" htmlFor={`${uid}-dim`}>
              <input id={`${uid}-dim`} className={inputClass} placeholder="Ex.: 60 × 80 cm" value={dimensions} onChange={(e) => setDimensions(e.target.value)} maxLength={40} />
            </Field>
          </div>

          <Field label="Descrição" htmlFor={`${uid}-desc`}>
            <textarea id={`${uid}-desc`} rows={4} className={cn(inputClass, 'resize-y leading-relaxed')} value={description} onChange={(e) => setDescription(e.target.value)} maxLength={600} />
          </Field>

          <fieldset className="flex flex-col gap-gutter-sm">
            <legend className="pb-gutter-xs font-label text-label-lg text-on-surface">Classificação etária</legend>
            <div className="flex flex-wrap gap-gutter-xs">
              {AGE_RATINGS.map((r) => (
                <label key={r.value} className={cn('flex min-h-9 cursor-pointer items-center rounded-full px-gutter-md font-label text-label-lg transition-colors', rating === r.value ? 'bg-primary text-on-primary' : 'border border-border bg-surface text-on-surface hover:bg-surface-container')}>
                  <input type="radio" name="rating" value={r.value} checked={rating === r.value} onChange={() => setRating(r.value)} className="sr-only" />
                  {r.short}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="flex flex-col gap-gutter-sm">
            <legend className="pb-gutter-xs font-label text-label-lg text-on-surface">Evidências de processo * <span className="font-body text-label-md text-on-surface-variant">(mín. 1)</span></legend>
            {EVIDENCE_OPTIONS.map((o) => {
              const checked = evidences.includes(o.kind)
              return (
                <label key={o.kind} className={cn('flex min-h-12 cursor-pointer items-center gap-gutter-md rounded-md border px-gutter-md transition-colors', checked ? 'border-primary bg-surface-container-low' : 'border-border bg-surface hover:bg-surface-container-low')}>
                  <input type="checkbox" checked={checked} onChange={() => toggleEvidence(o.kind)} className="size-4 accent-primary" />
                  <Icon name={o.icon} size={18} className="text-accent" />
                  <span className="font-body text-body-md text-on-surface">{o.label}</span>
                </label>
              )
            })}
          </fieldset>

          <label className="flex cursor-pointer items-start gap-gutter-md rounded-md bg-accent-container/60 p-gutter-md">
            <input type="checkbox" checked={declared} onChange={(e) => setDeclared(e.target.checked)} className="mt-1 size-4 accent-primary" />
            <span className="text-pretty font-body text-body-md text-on-surface">
              Declaro que esta obra foi criada inteiramente por mim, sem uso de inteligência artificial generativa em nenhuma etapa. *
            </span>
          </label>

          {error && (
            <p role="alert" className="flex items-start gap-gutter-xs rounded-md bg-error-container p-gutter-md font-body text-body-md text-on-error-container">
              <Icon name="error" size={18} />
              {error}
            </p>
          )}

          <button type="submit" disabled={processing} className={buttonClass.primary}>
            <Icon name="send" size={18} />
            Enviar para curadoria
          </button>
        </div>
      </form>
    </div>
  )
}
