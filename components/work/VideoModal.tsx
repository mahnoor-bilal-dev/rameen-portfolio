'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { PlayIcon } from '@/components/ui'
import Thumb from '@/components/Thumb'
import type { Video } from '@/lib/types'
import { youtubeEmbed } from '@/lib/youtube'

export default function VideoModal({
  video,
  index,
  total,
  onClose,
  onPrev,
  onNext,
}: {
  video: Video
  index: number
  total: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const embed = youtubeEmbed(video.youtubeUrl)
  const vertical = video.aspect === '9:16'

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose, onPrev, onNext])

  const details = [
    ['Client', video.client],
    ['What I did', video.whatIDid],
    ['Tools', video.tools],
  ].filter(([, v]) => v)

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={video.title} className="fade-in fixed inset-0 z-[80] flex text-left items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-8" onClick={onClose}>
      <div className="zoom-in relative grid max-h-full w-full max-w-[1100px] gap-6 overflow-y-auto rounded-[28px] border border-white/[.14] bg-[#161616] p-4 sm:p-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]" onClick={(e) => e.stopPropagation()}>
        <div className={`relative mx-auto w-full overflow-hidden rounded-2xl bg-black ${vertical ? 'max-w-[380px] [aspect-ratio:9/16] max-h-[78vh]' : '[aspect-ratio:16/9]'}`}>
          {embed ? (
            <iframe
              key={video.id}
              src={embed}
              title={video.title}
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <>
              <Thumb video={video} index={index} />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center text-sm text-mute">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-white/10"><PlayIcon /></span>
                Add the YouTube link for this video in the studio.
              </div>
            </>
          )}
        </div>
        <div className="flex flex-col gap-5 p-1">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[.14em] text-lilac">{video.category}</span>
              <h2 className="mt-2 text-3xl font-semibold leading-tight tracking-[-0.03em]">{video.title}</h2>
            </div>
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="btn btn-ghost h-11 w-11 flex-none text-lg">✕</button>
          </div>
          {video.description && <p className="text-base leading-relaxed text-mute">{video.description}</p>}
          {details.length > 0 && (
            <dl className="grid gap-3 border-t border-white/10 pt-5 text-sm">
              {details.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[110px_1fr] gap-3">
                  <dt className="text-mute-2">{k}</dt>
                  <dd className="m-0 text-[#E5E5E5]">{v}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
            <div className="flex items-center gap-2">
              <button type="button" onClick={onPrev} aria-label="Previous video" className="btn btn-ghost h-11 w-11">←</button>
              <button type="button" onClick={onNext} aria-label="Next video" className="btn btn-ghost h-11 w-11">→</button>
              <span className="ml-1 text-sm text-mute-2">{index + 1} / {total}</span>
            </div>
            <Link href="/about#contact" className="btn btn-primary px-5 py-3 text-sm">Start a similar project</Link>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
