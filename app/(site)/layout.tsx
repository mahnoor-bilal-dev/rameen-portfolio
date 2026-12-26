import Footer from '@/components/Footer'
import Header from '@/components/Header'
import RevealObserver from '@/components/RevealObserver'
import WhatsAppButton from '@/components/WhatsAppButton'
import { getSettings } from '@/lib/content'

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings()
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="sprog" aria-hidden="true" />
      <Header />
      <main>{children}</main>
      <Footer settings={settings} />
      <WhatsAppButton number={settings.whatsapp} />
      <RevealObserver />
    </>
  )
}
