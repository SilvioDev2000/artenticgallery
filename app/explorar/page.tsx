import { Suspense } from 'react'
import { ExploreView } from '@/components/views/explore-view'

export const metadata = { title: 'Explorar' }

export default function Page() {
  return (
    <Suspense>
      <ExploreView />
    </Suspense>
  )
}
