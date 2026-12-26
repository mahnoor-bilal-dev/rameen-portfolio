import Link from 'next/link'
import { whatsappLink } from '@/lib/content'
import type { Settings } from '@/lib/types'

export default function Footer({ settings }: { settings: Settings }) {
  return (
    <footer className="px-6 pb-10">
      <div className="mx-auto max-w-[1280px] border-t border-white/[.08] pt-10">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <Link href="/" className="text-lg font-semibold tracking-tight">
              Rameen <span className="font-normal text-mute-2">Fatima</span>
            </Link>
            <p className="mt-2 text-sm text-mute-2">© {new Date().getFullYear()} {settings.name} · {settings.role}</p>
          </div>
          <div className="flex flex-col items-start gap-3 sm:items-end">
            <nav aria-label="Footer" className="flex gap-5 text-sm text-mute">
              <Link className="hl" href="/">Home</Link>
              <Link className="hl" href="/work">Work</Link>
              <Link className="hl" href="/about">About &amp; Contact</Link>
            </nav>
            <div className="flex flex-wrap gap-5 text-sm text-mute-2">
              <a className="hl" href={`mailto:${settings.email}`}>{settings.email}</a>
              <a className="hl" href={whatsappLink(settings.whatsapp)} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              {settings.linkedin && <a className="hl" href={settings.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
              {settings.instagram && <a className="hl" href={settings.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
