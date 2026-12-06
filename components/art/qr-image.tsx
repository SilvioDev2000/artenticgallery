'use client'

import QRCode from 'qrcode'
import { useEffect, useState } from 'react'

export function QrImage({ code, size = 160 }: { code: string; size?: number }) {
  const [src, setSrc] = useState<string>()

  useEffect(() => {
    const url = `${window.location.origin}/verificar/${encodeURIComponent(code)}`
    QRCode.toDataURL(url, { width: size * 2, margin: 1, color: { dark: '#171717', light: '#FFFFFF' } }).then(setSrc)
  }, [code, size])

  return (
    <div className="shrink-0 rounded-md border border-border bg-surface p-gutter-xs" style={{ width: size + 10, height: size + 10 }}>
      {src && <img src={src} alt={`QR Code de verificação do certificado ${code}`} width={size} height={size} />}
    </div>
  )
}
