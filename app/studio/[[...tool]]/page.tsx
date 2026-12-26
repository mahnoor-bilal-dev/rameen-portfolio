import { sanityEnabled } from '@/sanity/env'
import Studio from './Studio'

export const dynamic = 'force-static'
export { metadata, viewport } from 'next-sanity/studio'

export default function StudioPage() {
  if (!sanityEnabled) {
    return (
      <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, fontFamily: 'system-ui', color: '#F5F5F5', background: '#141414' }}>
        <div style={{ maxWidth: 520, lineHeight: 1.6 }}>
          <h1 style={{ fontSize: 28 }}>Sanity isn&apos;t connected yet</h1>
          <p>Add NEXT_PUBLIC_SANITY_PROJECT_ID (and NEXT_PUBLIC_SANITY_DATASET) to your environment variables, then rebuild. The README explains each step.</p>
        </div>
      </main>
    )
  }
  return <Studio />
}
