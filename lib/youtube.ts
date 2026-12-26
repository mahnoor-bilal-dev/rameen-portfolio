/** Pull the 11-character video id out of any common YouTube link. */
export function youtubeId(url?: string): string | null {
  if (!url) return null
  const trimmed = url.trim()
  if (/^[\w-]{11}$/.test(trimmed)) return trimmed
  try {
    const u = new URL(trimmed)
    if (u.hostname.includes('youtu.be')) return u.pathname.slice(1, 12) || null
    const v = u.searchParams.get('v')
    if (v) return v.slice(0, 11)
    const m = u.pathname.match(/\/(shorts|embed|live|v)\/([\w-]{11})/)
    if (m) return m[2]
  } catch {
    return null
  }
  return null
}

export function youtubeThumb(url?: string): string | null {
  const id = youtubeId(url)
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null
}

/** Privacy-friendly embed that starts playing as soon as it loads. */
export function youtubeEmbed(url?: string): string | null {
  const id = youtubeId(url)
  return id
    ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`
    : null
}
