import ClientsMarquee from '@/components/home/ClientsMarquee'
import HeroTimeline from '@/components/home/HeroTimeline'
import HomeCta from '@/components/home/HomeCta'
import Process from '@/components/home/Process'
import SelectedWork from '@/components/home/SelectedWork'
import Testimonials from '@/components/home/Testimonials'
import { getFeaturedVideos, getSettings, getTestimonials } from '@/lib/content'

export const revalidate = 60

export default async function HomePage() {
  const [settings, featured, testimonials] = await Promise.all([getSettings(), getFeaturedVideos(), getTestimonials()])
  return (
    <>
      <HeroTimeline />
      <ClientsMarquee clients={settings.clients} />
      <SelectedWork videos={featured} />
      <Process />
      <Testimonials items={testimonials.items} drafts={testimonials.drafts} />
      <HomeCta settings={settings} />
    </>
  )
}
