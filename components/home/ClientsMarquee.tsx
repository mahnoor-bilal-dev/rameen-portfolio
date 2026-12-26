import { Pill } from '@/components/ui'

export default function ClientsMarquee({ clients }: { clients: string[] }) {
  const row = [...clients, ...clients]
  return (
    <section className="pt-6 pb-24 text-center">
      <Pill>Worked with</Pill>
      <div className="fade-x mt-9 overflow-hidden" data-reveal="">
        <div className="marquee flex w-max">
          {row.map((c, i) => (
            <span key={i} aria-hidden={i >= clients.length} className="hl inline-flex items-center gap-10 whitespace-nowrap pr-10 text-[28px] font-medium tracking-[-0.02em] text-mute">
              {c}
              <span aria-hidden="true" className="text-lg text-[#4A4A4A]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
