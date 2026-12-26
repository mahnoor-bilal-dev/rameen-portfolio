import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const inter = localFont({ src: './fonts/Inter-Variable.woff2', variable: '--font-inter', weight: '100 900', display: 'swap' })
const instrument = localFont({ src: './fonts/InstrumentSerif-Italic.woff2', variable: '--font-instrument', weight: '400', style: 'italic', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.URL || 'http://localhost:3000'),
  title: { default: 'Rameen Fatima — Video Editor & Motion Designer', template: '%s — Rameen Fatima' },
  description:
    'Rameen Fatima turns raw footage into scroll-stopping reels, SaaS animations, documentaries and ads for brands, SaaS companies and creators.',
  openGraph: {
    title: 'Rameen Fatima — Video Editor & Motion Designer',
    description: 'Reels, SaaS animations, documentaries and ads, cut for the people watching.',
    images: ['/images/og.jpg'],
    type: 'website',
  },
}

export const viewport: Viewport = { themeColor: '#141414' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${instrument.variable}`}>
      <body>{children}</body>
    </html>
  )
}
