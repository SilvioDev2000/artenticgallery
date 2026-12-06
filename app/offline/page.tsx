import Link from 'next/link'
import { EmptyState, buttonClass } from '@/components/ui-kit'

export const metadata = { title: 'Sem conexão' }

export default function OfflinePage() {
  return (
    <EmptyState
      icon="cloud_off"
      title="Você está offline"
      body="Sem conexão no momento. Suas obras salvas e favoritos continuam disponíveis no dispositivo."
      action={
        <Link href="/" className={buttonClass.primary}>
          Tentar novamente
        </Link>
      }
    />
  )
}
