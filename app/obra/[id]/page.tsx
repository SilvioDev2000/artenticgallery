import { ArtworkDetailView } from '@/components/views/artwork-detail-view'

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <ArtworkDetailView id={id} />
}
