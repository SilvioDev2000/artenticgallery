'use client'

import { Icon } from '@/components/icon'
import { buttonClass } from '@/components/ui-kit'

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex min-h-[60dvh] flex-col items-center justify-center gap-gutter-md px-page-margin text-center animate-surface-enter">
      <span className="flex size-16 items-center justify-center rounded-full bg-error-container">
        <Icon name="error" size={30} className="text-error" />
      </span>
      <div className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg-mobile text-on-background md:text-headline-lg">
          Algo deu errado
        </h1>
        <p className="mx-auto max-w-sm text-pretty font-body text-body-lg text-on-surface-variant">
          Ocorreu um erro inesperado ao carregar esta página. Tente novamente.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
        <button type="button" onClick={reset} className={buttonClass.primary}>Tentar novamente</button>
        <a href="/" className={buttonClass.secondary}>Voltar ao início</a>
      </div>
    </div>
  )
}
