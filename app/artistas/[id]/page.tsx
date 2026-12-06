import { ArtistDetailView } from '@/components/views/artists-view'

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <ArtistDetailView id={id} />
}
