import type { ReactNode } from 'react'

export function Pill({ children, reveal = true }: { children: ReactNode; reveal?: boolean }) {
  return (
    <span className="pill" data-reveal={reveal ? '' : undefined}>
      <span className="dotp" />
      {children}
    </span>
  )
}

/** Two-tone heading: muted first half, bright second half. */
export function TwoTone({
  muted,
  bright,
  as: Tag = 'h2',
  className = '',
  br = false,
  brightClass = 'grad',
}: {
  muted: ReactNode
  bright: ReactNode
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  br?: boolean
  brightClass?: string
}) {
  return (
    <Tag data-reveal="smear" className={`font-semibold tracking-[-0.045em] leading-[1.04] ${className}`}>
      <span className="text-mute-3">{muted}</span>
      {br ? <br /> : ' '}
      <span className={brightClass}>{bright}</span>
    </Tag>
  )
}

export function PlayIcon({ size = 18, color = '#F5F5F5' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3.5 1.8v8.4l6.8-4.2z" fill={color} />
    </svg>
  )
}
