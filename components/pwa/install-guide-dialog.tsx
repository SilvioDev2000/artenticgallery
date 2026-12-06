'use client'

import { Icon } from '@/components/icon'
import { Sheet } from '@/components/sheet'

const STEPS = {
  ios: [
    { icon: 'ios_share', text: 'Toque no botão Compartilhar na barra do Safari.' },
    { icon: 'add_box', text: 'Role e escolha “Adicionar à Tela de Início”.' },
    { icon: 'check_circle', text: 'Confirme em “Adicionar”. O ícone da galeria aparece na sua tela.' },
  ],
  android: [
    { icon: 'more_vert', text: 'Abra o menu ⋮ do navegador, no canto superior.' },
    { icon: 'install_mobile', text: 'Toque em “Instalar app” ou “Adicionar à tela inicial”.' },
    { icon: 'check_circle', text: 'Confirme. O app abre em tela cheia, como um aplicativo nativo.' },
  ],
  desktop: [
    { icon: 'install_desktop', text: 'Clique no ícone de instalação na barra de endereço do navegador.' },
    { icon: 'more_vert', text: 'Ou abra o menu do navegador e escolha “Instalar Human Art Gallery”.' },
    { icon: 'smartphone', text: 'No celular, abra este endereço e use o botão “Instalar app”.' },
  ],
} as const

export function InstallGuideDialog({
  open,
  onClose,
  platform,
}: {
  open: boolean
  onClose: () => void
  platform: 'ios' | 'android' | 'desktop'
}) {
  const steps = STEPS[platform]
  return (
    <Sheet open={open} onClose={onClose} title="Instalar no seu dispositivo">
      <div className="flex flex-col gap-gutter-lg">
        <div className="flex items-center gap-gutter-md">
          <img src="/icon-192x192.png" alt="" className="size-14 rounded-md border border-border" />
          <div>
            <p className="font-title text-title-md text-on-surface">Human Art Gallery</p>
            <p className="font-body text-body-md text-on-surface-variant">
              Acesso rápido, tela cheia e consulta de certificados offline.
            </p>
          </div>
        </div>
        <ol className="flex flex-col gap-gutter-sm">
          {steps.map((step, i) => (
            <li key={step.icon + i} className="flex items-start gap-gutter-md rounded-md bg-surface-container-low border border-border p-gutter-md">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary">
                <Icon name={step.icon} size={18} />
              </span>
              <p className="font-body text-body-md text-on-surface pt-1">{step.text}</p>
            </li>
          ))}
        </ol>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-primary px-gutter-lg font-label text-label-lg text-on-primary transition-colors duration-150 hover:bg-primary-container"
        >
          Entendi
        </button>
      </div>
    </Sheet>
  )
}
