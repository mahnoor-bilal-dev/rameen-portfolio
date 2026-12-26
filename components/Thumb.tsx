/* eslint-disable @next/next/no-img-element */
import { youtubeThumb } from '@/lib/youtube'
import type { Video } from '@/lib/types'

const GRADIENTS = [
  'linear-gradient(170deg, #4A3A66, #1C1726 45%, #141414)',
  'linear-gradient(135deg, #2A2A2A, #161616)',
  'linear-gradient(200deg, #1A1A1A, #3A3A3A)',
  'linear-gradient(160deg, #2E2640, #141414)',
  'linear-gradient(135deg, #3A3A3A, #1A1A1A)',
  'linear-gradient(170deg, #3B3150, #161616)',
]

/** Video thumbnail: custom image, else YouTube's, else a placeholder gradient. */
export default function Thumb({ video, index = 0, className = '' }: { video: Video; index?: number; className?: string }) {
  const src = video.thumbnail || youtubeThumb(video.youtubeUrl)
  if (src) {
    return <img src={src} alt="" loading="lazy" className={`thumb absolute inset-0 h-full w-full object-cover ${className}`} />
  }
  return <div className={`thumb absolute inset-0 ${className}`} style={{ background: GRADIENTS[index % GRADIENTS.length] }} aria-hidden="true" />
}
