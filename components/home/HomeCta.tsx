import Link from 'next/link'
import { Pill } from '@/components/ui'
import { whatsappLink } from '@/lib/content'
import type { Settings } from '@/lib/types'

export default function HomeCta({ settings }: { settings: Settings }) {
  return (
    <section className="relative isolate overflow-hidden px-6 pt-32 pb-28 text-center">
      <div className="sg" aria-hidden="true" />
      <Pill>Let&apos;s work together</Pill>
      <h2 data-reveal="smear" className="mx-auto mt-5 max-w-[960px] text-[clamp(44px,6.6vw,96px)] font-semibold leading-[1.04] tracking-[-0.045em]">
        <span className="text-mute-3">Have footage waiting?</span>
        <br />
        <span className="grad">Send it over.</span>
      </h2>
      <div data-reveal="" className="mt-10 flex justify-center">
        <Link href="/about#contact" className="btn btn-primary shine px-7 py-4 text-base">Start a project →</Link>
      </div>
      <p data-reveal="" className="mt-5 text-[15px] text-mute">
        <a className="hl" href={`mailto:${settings.email}`}>{settings.email}</a>
        {' · '}
        <a className="hl" href={whatsappLink(settings.whatsapp)} target="_blank" rel="noopener noreferrer">{settings.whatsapp}</a>
      </p>
    </section>
  )
}
