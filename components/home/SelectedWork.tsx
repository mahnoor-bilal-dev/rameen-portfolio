import Link from 'next/link'
import Thumb from '@/components/Thumb'
import { Pill, PlayIcon, TwoTone } from '@/components/ui'
import type { Video } from '@/lib/types'

/* Starting slot of each of the 11 cards (matches the cflow keyframes in globals.css). */
const SLOTS = [
  { x: 858, w: 64, h: 70, o: 0 },
  { x: 774, w: 64, h: 70, o: 1 },
  { x: 674, w: 96, h: 104, o: 1 },
  { x: 522, w: 168, h: 190, o: 1 },
  { x: 298, w: 240, h: 272, o: 1 },
  { x: 0, w: 316, h: 480, o: 1 },
  { x: -298, w: 240, h: 272, o: 1 },
  { x: -522, w: 168, h: 190, o: 1 },
  { x: -674, w: 96, h: 104, o: 1 },
  { x: -774, w: 64, h: 70, o: 1 },
  { x: -858, w: 64, h: 70, o: 0 },
]
const STEP = 2.6

export default function SelectedWork({ videos }: { videos: Video[] }) {
  // The loop always needs 11 cards; repeat the featured videos to fill it.
  const cards = Array.from({ length: SLOTS.length }, (_, i) => videos[i % videos.length])
  return (
    <section className="relative isolate overflow-hidden pt-24 pb-32">
      <div className="sg" aria-hidden="true" />
      <div className="px-6 text-center">
        <Pill>Selected work</Pill>
        <TwoTone muted="A few edits" bright="I'm proud of." br className="mx-auto mt-5 max-w-[960px] text-[clamp(44px,6vw,84px)]" />
      </div>
      <div className="hstrip mt-16" aria-label="Featured videos">
        {cards.map((v, j) => {
          const s = SLOTS[j]
          return (
            <Link
              key={j}
              href={`/work#${v.slug}`}
              aria-label={`Watch ${v.title}`}
              tabIndex={j === 5 ? 0 : -1}
              className="hcard gb rounded-xl"
              style={{ ['--d' as string]: `${-(j * STEP).toFixed(1)}s`, left: `calc(50% + ${s.x}px)`, width: s.w, height: s.h, opacity: s.o }}
            >
              <Thumb video={v} index={j} />
              <span
                className="hcap absolute inset-0 flex flex-col justify-end gap-1.5 p-[22px] text-left"
                style={{ background: 'linear-gradient(transparent 45%, rgba(10,10,10,.85))', opacity: j === 5 ? 1 : undefined }}
              >
                <span className="fplay"><PlayIcon /></span>
                <span className="text-[11px] font-semibold uppercase tracking-[.14em] text-lilac">{v.category}</span>
                <span className="text-[22px] font-semibold leading-tight tracking-[-0.02em] text-white">{v.title}</span>
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
