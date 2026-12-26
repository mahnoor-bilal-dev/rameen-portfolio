import Link from 'next/link'
import { Pill } from '@/components/ui'

const STEPS = [
  ['01', 'Send your footage', 'Raw clips, a script or a reference video. A Drive link is fine.'],
  ['02', 'Get a plan', 'I come back with ideas for the hook, style and pacing.'],
  ['03', 'Get your cut', 'Edited, animated and exported in every format you need.'],
]

export default function WorkCta() {
  return (
    <section className="relative isolate overflow-hidden px-6 pt-24 pb-32">
      <div className="sg" aria-hidden="true" />
      <div
        data-reveal=""
        className="gb on relative mx-auto grid max-w-[1160px] items-center gap-12 overflow-hidden rounded-[36px] border border-white/[.12] p-[clamp(28px,5vw,64px)] md:grid-cols-2"
        style={{ background: 'linear-gradient(150deg, rgba(255,255,255,.06), rgba(255,255,255,.015) 55%), radial-gradient(60% 90% at 100% 100%, rgba(139,74,227,.35), transparent 70%), #161616' }}
      >
        <div>
          <Pill reveal={false}>Next step</Pill>
          <h2 className="mt-5 text-[clamp(44px,5.4vw,76px)] font-semibold leading-[1.02] tracking-[-0.045em]">
            <span className="text-mute-2">Have a project</span>
            <br />
            <span className="accent">in mind?</span>
          </h2>
          <p className="mt-5 max-w-[440px] text-lg leading-relaxed text-mute">
            Tell me what you&apos;re making and who it&apos;s for. I&apos;ll help you turn it into something people actually watch.
          </p>
          <Link href="/about#contact" className="btn btn-primary shine mt-8 px-7 py-4 text-base">Start a project →</Link>
        </div>
        <div className="border-b border-white/10">
          {STEPS.map(([n, t, d]) => (
            <div key={n} className="stp flex items-start gap-[18px] border-t border-white/10 py-[22px]">
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-lilac/60 text-[13px] font-semibold text-lilac-2 shadow-[0_0_16px_rgba(154,92,240,.45)]">{n}</span>
              <span>
                <span className="block text-[19px] font-semibold tracking-[-0.02em] text-white">{t}</span>
                <span className="mt-1 block text-[15px] leading-normal text-mute">{d}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
