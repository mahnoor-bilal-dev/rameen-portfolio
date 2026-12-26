'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import Thumb from '@/components/Thumb'
import { PlayIcon } from '@/components/ui'
import type { Video } from '@/lib/types'
import VideoModal from './VideoModal'

export default function WorkGallery({ videos, categories }: { videos: Video[]; categories: string[] }) {
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState<number | null>(null)

  const list = useMemo(() => (filter === 'All' ? videos : videos.filter((v) => v.category === filter)), [filter, videos])
  const usedCategories = categories.filter((c) => videos.some((v) => v.category === c))

  // Open a video straight away when arriving from a link like /work#podcast-short
  useEffect(() => {
    const slug = decodeURIComponent(window.location.hash.slice(1))
    if (!slug) return
    const i = videos.findIndex((v) => v.slug === slug)
    if (i >= 0) setOpen(i)
  }, [videos])

  const close = useCallback(() => {
    setOpen(null)
    if (window.location.hash) history.replaceState(null, '', window.location.pathname)
  }, [])
  const prev = useCallback(() => setOpen((i) => (i === null ? i : (i - 1 + list.length) % list.length)), [list.length])
  const next = useCallback(() => setOpen((i) => (i === null ? i : (i + 1) % list.length)), [list.length])

  return (
    <>
      <div role="group" aria-label="Filter by category" className="up mt-9 flex flex-wrap justify-center gap-2" style={{ animationDelay: '.45s' }}>
        {['All', ...usedCategories].map((c) => {
          const on = c === filter
          return (
            <button
              key={c}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(c)}
              className={`cursor-pointer rounded-full border px-[18px] py-[11px] text-sm font-medium transition hover:-translate-y-0.5 ${
                on ? 'border-white bg-white text-ink shadow-[0_10px_26px_-14px_rgba(255,255,255,.5)]' : 'border-white/[.12] bg-white/[.04] text-mute hover:border-white/45'
              }`}
            >
              {c}
            </button>
          )
        })}
      </div>

      <div className="mx-auto mt-14 max-w-[1240px] columns-2 gap-3 sm:gap-5 lg:columns-4">
        {list.map((v, i) => (
          <button
            key={v.id}
            type="button"
            onClick={() => setOpen(i)}
            className="vc lift gb mb-3 sm:mb-5 block w-full cursor-pointer break-inside-avoid overflow-hidden rounded-[22px] border border-white/[.12] bg-[#1A1A1A] p-0 text-left"
          >
            <span className={`relative block overflow-hidden ${v.aspect === '9:16' ? '[aspect-ratio:9/16]' : '[aspect-ratio:16/9]'}`}>
              <Thumb video={v} index={i} />
              <span className="absolute left-3.5 top-3.5 rounded-full border border-white/20 bg-[#141414]/60 px-2.5 py-1 text-[11px] font-semibold">{v.aspect}</span>
              <span className="fplay"><PlayIcon /></span>
            </span>
            <span className="block px-3 pt-3 pb-4 sm:px-[18px] sm:pt-4 sm:pb-5">
              <span className="block text-[10px] font-semibold uppercase tracking-[.14em] text-[#D4D4D4]">{v.category}</span>
              <span className="mt-1.5 block text-[15px] sm:text-[17px] font-semibold tracking-[-0.02em] text-white">{v.title}</span>
              {v.description && <span className="mt-1.5 hidden sm:block text-[13px] leading-normal text-mute">{v.description}</span>}
            </span>
          </button>
        ))}
      </div>

      {open !== null && list[open] && (
        <VideoModal video={list[open]} index={open} total={list.length} onClose={close} onPrev={prev} onNext={next} />
      )}
    </>
  )
}
