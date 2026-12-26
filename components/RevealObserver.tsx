'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/*
 * Animates every [data-reveal] element in when it scrolls into view,
 * and counts up every [data-count] number. Server-rendered HTML stays
 * fully visible without JavaScript; the hidden start state only
 * applies once this runs (it adds the "js" class to <html>).
 */
export default function RevealObserver() {
  const path = usePathname()

  useEffect(() => {
    const root = document.documentElement
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    root.classList.add('js')

    const counters = Array.from(document.querySelectorAll<HTMLElement>('[data-count]'))
    const countUp = (el: HTMLElement) => {
      const end = Number(el.dataset.count || 0)
      const start = performance.now()
      const dur = 1400
      const step = (t: number) => {
        const p = Math.min(1, (t - start) / dur)
        el.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          const el = e.target as HTMLElement
          if (el.dataset.count !== undefined) countUp(el)
          else el.setAttribute('data-in', '')
          io.unobserve(el)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )

    document.querySelectorAll('[data-reveal]:not([data-in])').forEach((el) => io.observe(el))
    for (const el of counters) {
      el.textContent = '0'
      io.observe(el)
    }
    return () => io.disconnect()
  }, [path])

  return null
}
