import Link from 'next/link'

type Clip = { label: string; left: number; width: number; tone: 'light' | 'dark' | 'darker' | 'violet' | 'bed' }

const V2: Clip[] = [
  { label: 'Hook title', left: 4, width: 14, tone: 'light' },
  { label: 'Animated captions', left: 30, width: 20, tone: 'light' },
  { label: 'Motion GFX', left: 62, width: 16, tone: 'light' },
  { label: 'CTA', left: 86, width: 12, tone: 'light' },
]
const V1: Clip[] = [
  { label: 'Hook', left: 0, width: 12, tone: 'dark' },
  { label: 'B-roll', left: 12, width: 24, tone: 'darker' },
  { label: 'Interview', left: 36, width: 28, tone: 'dark' },
  { label: 'Product shot', left: 64, width: 20, tone: 'darker' },
  { label: 'Outro', left: 84, width: 16, tone: 'dark' },
]
const A2: Clip[] = [
  { label: 'Music bed', left: 0, width: 100, tone: 'bed' },
  { label: 'Whoosh', left: 11, width: 6, tone: 'violet' },
  { label: 'Riser', left: 35, width: 5, tone: 'violet' },
  { label: 'Hit', left: 63, width: 5, tone: 'violet' },
]
const TONES: Record<Clip['tone'], string> = {
  light: 'bg-[#EDEDED] text-ink',
  dark: 'bg-[#2A2A2A] border border-white/[.14] text-[#F5F5F5]',
  darker: 'bg-[#202020] border border-white/[.12] text-[#F5F5F5]',
  violet: 'bg-violet text-white',
  bed: 'bg-white/[.14] border border-white/30 text-[#D4D4D4]',
}

const bars = Array.from({ length: 80 }, (_, i) => ({
  h: 22 + Math.round(70 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.17))),
  d: -(i % 9) * 0.13,
}))

let clipIndex = 0
function Lane({ name, height, children }: { name: string; height: number; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[52px_minmax(0,1fr)] items-center gap-2.5">
      <span className="rounded-md border border-white/[.12] bg-white/[.04] py-1.5 text-center text-[11px] font-semibold tracking-[.08em] text-mute-2">{name}</span>
      <div className="relative rounded-lg bg-white/[.03]" style={{ height }}>
        {children}
      </div>
    </div>
  )
}
function Clips({ clips }: { clips: Clip[] }) {
  return (
    <>
      {clips.map((c) => (
        <span
          key={c.label}
          className={`clip absolute top-1.5 bottom-1.5 flex items-center overflow-hidden whitespace-nowrap rounded-[7px] px-2.5 text-xs font-medium ${TONES[c.tone]}`}
          style={{ left: `${c.left}%`, width: `${c.width}%`, animationDelay: `${0.8 + clipIndex++ * 0.12}s` }}
        >
          {c.label}
        </span>
      ))}
    </>
  )
}

export default function HeroTimeline() {
  clipIndex = 0
  const words = ['scroll-stopping reels.', 'SaaS animations.', 'documentaries.', 'ads people finish.', 'scroll-stopping reels.']
  return (
    <section className="relative isolate overflow-hidden px-6 pt-20 pb-28 text-center sm:pt-24">
      <div aria-hidden="true" className="absolute inset-0 -z-20" style={{ background: 'radial-gradient(55% 45% at 50% 0%, rgba(154,92,240,.22), transparent 70%)' }} />
      <div
        aria-hidden="true"
        className="beam absolute left-1/2 top-0 -z-10 h-[460px] w-0.5 -ml-px"
        style={{ background: 'linear-gradient(#FFFFFF, rgba(199,169,245,.6) 40%, transparent)', boxShadow: '0 0 24px 6px rgba(199,169,245,.35)' }}
      />
      <div
        aria-hidden="true"
        className="horizon absolute left-1/2 -z-10 h-[2800px] w-[2800px] -ml-[1400px] rounded-full bg-ink"
        style={{ top: 700, boxShadow: '0 -2px 0 rgba(199,169,245,.7), 0 -30px 90px rgba(154,92,240,.45), 0 -120px 220px rgba(154,92,240,.22), inset 0 60px 120px -60px rgba(154,92,240,.4)' }}
      />
      <h1 className="mx-auto max-w-[1200px] text-[clamp(40px,6.6vw,92px)] font-semibold leading-[1.1] tracking-[-0.045em]">
        <span className="wd" style={{ animationDelay: '.15s' }}>I turn raw footage into</span>
        <br />
        <span className="wd" style={{ animationDelay: '.35s' }}>
          <span className="tick">
            <span>
              {words.map((w, i) => (
                <span key={i} className="accent">{w}</span>
              ))}
            </span>
          </span>
        </span>
      </h1>
      <p className="up mx-auto mt-7 max-w-[560px] text-[19px] leading-relaxed text-mute" style={{ animationDelay: '.5s' }}>
        I&apos;m Rameen Fatima, a video editor and motion designer for brands, SaaS companies and creators.
      </p>
      <div className="up mt-9 flex flex-wrap justify-center gap-3" style={{ animationDelay: '.6s' }}>
        <Link href="/about#contact" className="btn btn-primary shine px-7 py-4 text-base">Start a project →</Link>
        <Link href="/work" className="btn btn-ghost px-7 py-4 text-base">See my work</Link>
      </div>

      <div
        className="up relative mx-auto mt-[72px] max-w-[1100px] rounded-3xl border border-white/[.16] bg-[#1a1a1a]/90 px-[18px] pt-4 pb-5 text-left backdrop-blur-xl"
        style={{ animationDelay: '.7s', boxShadow: '0 -1px 0 rgba(199,169,245,.35), 0 60px 120px -40px rgba(0,0,0,.9)' }}
        aria-label="Animated editing timeline"
        role="img"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-0.5 pb-3.5">
          <div className="flex items-center gap-3">
            <span className="flex gap-1.5">
              <span className="h-[11px] w-[11px] rounded-full bg-[#3A3A3A]" />
              <span className="h-[11px] w-[11px] rounded-full bg-[#5A5A5A]" />
              <span className="h-[11px] w-[11px] rounded-full bg-violet" />
            </span>
            <span className="text-[13px] text-mute">rameen_final_cut_v12</span>
          </div>
          <div className="hidden items-center gap-3.5 text-[#D4D4D4] sm:flex" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 20 9 12l10-8M5 19V5" /></svg>
            <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-white">
              <svg width="11" height="11" viewBox="0 0 12 12"><path d="M3.5 1.8v8.4l6.8-4.2z" fill="#141414" /></svg>
            </span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 4 10 8-10 8M19 5v14" /></svg>
          </div>
          <span className="text-sm font-medium tracking-[.04em]">
            00:00:<span className="tc" />:12
          </span>
        </div>
        <div className="relative mt-3 overflow-x-auto py-1.5 sm:overflow-visible">
          <div className="relative min-w-[640px]">
            <div className="ml-[62px] flex justify-between border-b border-dashed border-white/15 pb-1 text-[11px] text-mute-2">
              {['00:00', '00:05', '00:10', '00:15', '00:20', '00:25', '00:30'].map((t) => <span key={t}>{t}</span>)}
            </div>
            <div className="mt-2 flex flex-col gap-2">
              <Lane name="V2" height={44}><Clips clips={V2} /></Lane>
              <Lane name="V1" height={52}><Clips clips={V1} /></Lane>
              <Lane name="A1" height={48}>
                <div className="absolute inset-x-2 inset-y-1.5 flex items-center gap-[3px]">
                  {bars.map((b, i) => (
                    <span key={i} className="wv flex-1 rounded-sm bg-[#D4D4D4] opacity-55" style={{ height: `${b.h}%`, animationDelay: `${b.d}s` }} />
                  ))}
                </div>
              </Lane>
              <Lane name="A2" height={40}><Clips clips={A2} /></Lane>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[62px] right-0">
              <div className="ph absolute -top-1.5 -bottom-1.5 -ml-px w-0.5" style={{ background: 'linear-gradient(#F5F5F5, #8B4AE3)', boxShadow: '0 0 14px #8B4AE3' }}>
                <span className="absolute top-0 -left-[5px] h-3 w-3 rounded-[3px] bg-[#F5F5F5]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
