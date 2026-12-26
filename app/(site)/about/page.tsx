import type { Metadata } from 'next'
import AboutIntro from '@/components/about/AboutIntro'
import Contact from '@/components/about/Contact'
import TunnelHero from '@/components/about/TunnelHero'
import { getSettings } from '@/lib/content'

export const revalidate = 60
export const metadata: Metadata = { title: 'About & Contact', description: 'About Rameen Fatima, video editor and motion designer, and how to start a project.' }

export default async function AboutPage() {
  const settings = await getSettings()
  return (
    <>
      <TunnelHero />
      <AboutIntro settings={settings} />
      <Contact settings={settings} />
    </>
  )
}
