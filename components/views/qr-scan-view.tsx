'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Icon } from '@/components/icon'
import { Card, PageHeader, buttonClass } from '@/components/ui-kit'

type Detector = { detect: (src: HTMLVideoElement) => Promise<{ rawValue: string }[]> }

function extractCode(raw: string) {
  const match = raw.match(/verificar\/([^/?#]+)/)
  return decodeURIComponent(match ? match[1] : raw).trim()
}

export function QrScanView() {
  const router = useRouter()
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const [scanning, setScanning] = useState(false)
  const [message, setMessage] = useState<string>()
  const [code, setCode] = useState('')

  const stop = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
    setScanning(false)
  }

  useEffect(() => stop, [])

  const start = async () => {
    setMessage(undefined)
    const BD = (window as unknown as { BarcodeDetector?: new (o: { formats: string[] }) => Detector }).BarcodeDetector
    if (!navigator.mediaDevices?.getUserMedia) {
      setMessage('Câmera indisponível neste navegador. Digite o código do certificado abaixo.')
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
      streamRef.current = stream
      setScanning(true)
      const video = videoRef.current!
      video.srcObject = stream
      await video.play()
      if (!BD) {
        setMessage('Leitura automática não suportada neste navegador. Use a câmera nativa do celular ou digite o código.')
        return
      }
      const detector = new BD({ formats: ['qr_code'] })
      const loop = async () => {
        if (!streamRef.current) return
        try {
          const found = await detector.detect(video)
          if (found[0]?.rawValue) {
            const c = extractCode(found[0].rawValue)
            stop()
            router.push(`/verificar/${encodeURIComponent(c)}`)
            return
          }
        } catch {}
        requestAnimationFrame(loop)
      }
      loop()
    } catch {
      stop()
      setMessage('Permissão de câmera negada. Autorize o acesso ou digite o código manualmente.')
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const c = extractCode(code)
    if (c) router.push(`/verificar/${encodeURIComponent(c)}`)
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-gutter-lg">
      <PageHeader title="Consultar autenticidade" description="Aponte a câmera para o QR Code da obra ou digite o código do certificado." />

      <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-primary">
        <video ref={videoRef} playsInline muted className={scanning ? 'size-full object-cover' : 'hidden'} />
        {!scanning && (
          <div className="flex flex-col items-center gap-gutter-md px-gutter-lg text-center text-on-primary">
            <Icon name="qr_code_scanner" size={56} />
            <p className="font-body text-body-md opacity-80">A câmera é usada apenas no seu dispositivo para ler o código.</p>
          </div>
        )}
        <div aria-hidden className="pointer-events-none absolute inset-12 rounded-lg border-2 border-on-primary/70" />
      </div>

      {scanning ? (
        <button type="button" onClick={stop} className={buttonClass.secondary}>
          <Icon name="stop_circle" size={18} />
          Parar câmera
        </button>
      ) : (
        <button type="button" onClick={start} className={buttonClass.primary}>
          <Icon name="photo_camera" size={18} />
          Abrir câmera
        </button>
      )}
      {message && (
        <p role="status" className="rounded-md bg-accent-container p-gutter-md font-body text-body-md text-on-accent-container">{message}</p>
      )}

      <Card>
        <form onSubmit={onSubmit} className="flex flex-col gap-gutter-sm">
          <label htmlFor="cert-code" className="font-label text-label-lg text-on-surface">Código do certificado</label>
          <div className="flex gap-gutter-sm">
            <input
              id="cert-code"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="HAG-2026-XXXXXX"
              autoCapitalize="characters"
              className="min-h-11 min-w-0 flex-1 rounded-md border border-border bg-surface px-gutter-md font-mono text-mono-sm text-on-surface outline-none focus:border-primary"
            />
            <button type="submit" className={buttonClass.primary}>Validar</button>
          </div>
        </form>
      </Card>
    </div>
  )
}
