import { VerifyView } from '@/components/views/verify-view'

export const metadata = { title: 'Verificação de certificado' }

export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params
  return <VerifyView code={decodeURIComponent(code)} />
}
