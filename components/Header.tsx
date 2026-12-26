'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About & Contact' },
]

export default function Header() {
  const path = usePathname()
  return (
    <header className="sticky top-0 z-40 border-b border-white/[.08] bg-ink/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-6 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Rameen <span className="font-normal text-mute-2">Fatima</span>
        </Link>
        <nav aria-label="Main" className="order-3 flex w-full justify-center gap-0.5 rounded-full border border-white/10 bg-white/[.04] p-1 sm:order-none sm:w-auto">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="navlink" aria-current={path === l.href ? 'page' : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href="/about#contact" className="btn btn-primary shine px-5 py-[11px] text-sm">
          Start a project
        </Link>
      </div>
    </header>
  )
}
