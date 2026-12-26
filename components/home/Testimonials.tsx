import { Pill, TwoTone } from '@/components/ui'
import type { Testimonial } from '@/lib/types'

function initials(name: string) {
  return name.replace(/^Dr\.?\s+/i, '').split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
}

function Card({ t }: { t: Testimonial }) {
  return (
    <figure className="gb m-0 flex w-[380px] flex-none flex-col gap-5 whitespace-normal rounded-3xl border border-white/[.12] bg-[#141414]/70 p-7 backdrop-blur-md max-sm:w-[300px]">
      <div className="flex gap-[3px]" aria-label="5 stars">
        {Array.from({ length: 5 }, (_, i) => (
          <svg key={i} width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.2 6.6.7-5 4.5 1.4 6.6L12 17.2l-5.9 3.3 1.4-6.6-5-4.5 6.6-.7z" fill="#C7A9F5" /></svg>
        ))}
      </div>
      <blockquote className="m-0 text-[17px] leading-relaxed tracking-[-0.01em] text-[#F5F5F5]">“{t.quote}”</blockquote>
      <figcaption className="mt-auto flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-lilac/60 bg-[#1E1E1E] text-[13px] font-semibold text-lilac-2 shadow-[0_0_14px_rgba(154,92,240,.45)]">
          {initials(t.name)}
        </span>
        <span className="text-[15px] font-semibold text-white">{t.name}</span>
      </figcaption>
    </figure>
  )
}

function Row({ items, reverse, duration }: { items: Testimonial[]; reverse?: boolean; duration: number }) {
  return (
    <div className={`marquee flex w-max gap-4 ${reverse ? 'rev' : ''}`} style={{ animationDuration: `${duration}s` }}>
      {items.map((t) => <Card key={t.id} t={t} />)}
      <div aria-hidden="true" className="flex gap-4">
        {items.map((t) => <Card key={`${t.id}-dup`} t={t} />)}
      </div>
    </div>
  )
}

export default function Testimonials({ items, drafts }: { items: Testimonial[]; drafts: boolean }) {
  if (!items.length) return null
  const half = Math.ceil(items.length / 2)
  const row1 = items.slice(0, Math.max(half, 1))
  const row2 = items.length > 3 ? items.slice(half) : []
  return (
    <section className="relative isolate overflow-hidden py-28">
      <div className="px-6 text-center">
        <Pill>Testimonials</Pill>
        <TwoTone muted="Hear it from" bright="the people I've worked with." className="mx-auto mt-5 max-w-[960px] text-[clamp(36px,4.8vw,64px)]" />
        {drafts && (
          <p className="mx-auto mt-4 table rounded-full border border-dashed border-white/25 px-3.5 py-1.5 text-xs text-mute">
            Draft quotes: confirm the wording with each client before launch
          </p>
        )}
      </div>
      <div className="tm fade-x mt-14 flex flex-col gap-4 overflow-hidden" data-reveal="">
        <Row items={row1.length < 4 ? [...row1, ...row1] : row1} duration={70} />
        {row2.length > 0 && <Row items={row2.length < 4 ? [...row2, ...row1.slice(0, 1)] : row2} reverse duration={60} />}
      </div>
    </section>
  )
}
