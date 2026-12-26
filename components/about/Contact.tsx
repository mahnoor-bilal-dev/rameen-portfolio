import { Pill } from '@/components/ui'
import { whatsappLink } from '@/lib/content'
import type { Settings } from '@/lib/types'

const ICONS: Record<string, React.ReactNode> = {
  mail: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></>,
  wa: <><path d="M4 20l1.3-3.8A8 8 0 1 1 8 19z" /><path d="M9 9.5c.5 2 2 3.5 4 4l1.2-1.2 2 .8c-.3 1.4-1.4 2-2.6 1.8-3-.6-5.4-3-6-6C7.4 7.7 8 6.6 9.4 6.3l.8 2z" /></>,
  in: <><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></>,
  ig: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5v.01" /></>,
}

const BRIEF = ['What the video is for', 'Where it will be posted', 'A reference you like', 'Your deadline']
const BRIEF_TEXT = `Hi Rameen,

What the video is for:
Where it will be posted:
A reference I like:
Footage link (Drive, YouTube, Dropbox):
Deadline:
`

export default function Contact({ settings }: { settings: Settings }) {
  const channels = [
    { k: 'mail', label: 'Email', value: settings.email, href: `mailto:${settings.email}` },
    { k: 'wa', label: 'WhatsApp', value: settings.whatsapp, href: whatsappLink(settings.whatsapp) },
    settings.linkedin && { k: 'in', label: 'LinkedIn', value: settings.name, href: settings.linkedin },
    settings.instagram && { k: 'ig', label: 'Instagram', value: 'Instagram', href: settings.instagram },
  ].filter(Boolean) as { k: string; label: string; value: string; href: string }[]

  return (
    <section id="contact" className="relative isolate scroll-mt-24 overflow-hidden px-6 pt-28 pb-32">
      <div className="sg" aria-hidden="true" />
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center">
          <Pill>Contact</Pill>
          <h2 data-reveal="smear" className="mx-auto mt-5 max-w-[960px] text-[clamp(44px,6vw,86px)] font-semibold leading-[1.04] tracking-[-0.045em]">
            <span className="text-mute-3">Tell me what</span>
            <br />
            <span className="accent">you&apos;re making.</span>
          </h2>
          <p data-reveal="" className="mx-auto mt-6 max-w-[520px] text-[19px] leading-normal text-mute">
            Send your footage or a reference. I&apos;ll come back with ideas and a plan.
          </p>
        </div>

        <div data-reveal="" className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
          {channels.map((c) => (
            <a key={c.k} href={c.href} target={c.k === 'mail' ? undefined : '_blank'} rel="noopener noreferrer" className="ct lift gb flex items-center gap-4 rounded-[22px] border border-white/[.12] bg-white/[.035] px-[22px] py-5">
              <span className="ico flex h-[46px] w-[46px] flex-none items-center justify-center rounded-[14px] bg-white">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#141414" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[c.k]}</svg>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium uppercase tracking-[.12em] text-mute-2">{c.label}</span>
                <span className="mt-1 block truncate text-[15px] font-medium text-white">{c.value}</span>
              </span>
              <span className="arr text-lg text-lilac" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>

        <div data-reveal="" className="gb on relative mt-4 grid overflow-hidden rounded-[32px] border border-white/[.12] md:grid-cols-2" style={{ background: 'linear-gradient(160deg, rgba(255,255,255,.05), rgba(255,255,255,.015)), #161616' }}>
          <div className="border-b border-white/[.08] p-10 md:border-r md:border-b-0" style={{ background: 'radial-gradient(80% 70% at 0% 100%, rgba(139,74,227,.3), transparent 70%)' }}>
            <h3 className="text-4xl font-semibold leading-[1.08] tracking-[-0.035em]">
              Start with
              <br />
              <span className="grad">a quick brief.</span>
            </h3>
            <p className="mt-4 text-base leading-relaxed text-mute">A few lines is enough. The more context, the better the first cut.</p>
            <ul className="mt-7 flex list-none flex-col gap-3.5 p-0">
              {BRIEF.map((b) => (
                <li key={b} className="flex items-center gap-3 text-[15px] text-[#E5E5E5]">
                  <span className="flex h-[22px] w-[22px] flex-none items-center justify-center rounded-full border border-lilac/55 bg-violet/20">
                    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#E4D4FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m2.5 6.2 2.3 2.3 4.7-5" /></svg>
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center gap-4 p-10">
            <p className="text-sm font-medium uppercase tracking-[.12em] text-mute-2">Send it your way</p>
            <a
              href={`mailto:${settings.email}?subject=${encodeURIComponent('New video project')}&body=${encodeURIComponent(BRIEF_TEXT)}`}
              className="btn btn-primary shine px-6 py-5 text-base"
            >
              Email me your brief <span aria-hidden="true">→</span>
            </a>
            <a href={whatsappLink(settings.whatsapp, BRIEF_TEXT)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost px-6 py-5 text-base">
              Send it on WhatsApp <span aria-hidden="true">→</span>
            </a>
            <p className="text-[13px] leading-relaxed text-mute-2">
              Both open with the brief questions already filled in, so you only add your answers and your footage link.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
