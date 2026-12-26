import type { Metadata } from 'next'
import WorkCta from '@/components/work/WorkCta'
import WorkGallery from '@/components/work/WorkGallery'
import { getCategories, getVideos } from '@/lib/content'

export const revalidate = 60
export const metadata: Metadata = { title: 'Work', description: 'Reels, explainers, documentaries, SaaS animations and ads edited by Rameen Fatima.' }

export default async function WorkPage() {
  const [videos, categories] = await Promise.all([getVideos(), getCategories()])
  return (
    <>
      <section className="relative isolate px-6 pt-24 pb-6 text-center">
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(50% 60% at 50% 0%, rgba(154,92,240,.18), transparent 70%)' }} />
        <span className="pill up">
          <span className="dotp" />Portfolio
        </span>
        <h1 className="mt-6 text-[clamp(44px,6.4vw,92px)] font-semibold leading-[1.02] tracking-[-0.045em]">
          <span className="wd text-mute-2" style={{ animationDelay: '.1s' }}>Edits worth</span>{' '}
          <span className="wd accent" style={{ animationDelay: '.25s' }}>rewatching.</span>
        </h1>
        <p className="up mx-auto mt-5 max-w-[520px] text-lg leading-relaxed text-mute" style={{ animationDelay: '.35s' }}>
          A small, hand-picked set. Each piece shows a different skill.
        </p>
        <WorkGallery videos={videos} categories={categories} />
      </section>
      <WorkCta />
    </>
  )
}
