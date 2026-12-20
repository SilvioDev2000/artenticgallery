import Link from 'next/link'
import { Icon } from '@/components/icon'
import { buttonClass } from '@/components/ui-kit'

export default function NotFound() {
  return (
    <div className="flex min-h-[60dvh] flex-col items-center justify-center gap-gutter-md px-page-margin text-center animate-surface-enter">
      <span className="flex size-16 items-center justify-center rounded-full bg-surface-container">
        <Icon name="brush" size={30} className="text-on-surface-variant" />
      </span>
      <div className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg-mobile text-on-background md:text-headline-lg">
          Página não encontrada
        </h1>
        <p className="mx-auto max-w-sm text-pretty font-body text-body-lg text-on-surface-variant">
          O endereço que você tentou acessar não existe ou foi movido.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
        <Link href="/" className={buttonClass.primary}>Voltar ao início</Link>
        <Link href="/explorar" className={buttonClass.secondary}>Explorar acervo</Link>
      </div>
    </div>
  )
}
