export type Aspect = '9:16' | '16:9'

export type Video = {
  id: string
  slug: string
  title: string
  category: string
  aspect: Aspect
  /** Full YouTube link (watch, youtu.be, shorts or embed). Empty until you add one. */
  youtubeUrl?: string
  /** Optional custom thumbnail. Without one, the YouTube thumbnail is used. */
  thumbnail?: string
  client?: string
  description?: string
  whatIDid?: string
  tools?: string
  featured?: boolean
}

export type Testimonial = {
  id: string
  name: string
  quote: string
  /** Turn on once the client has agreed to the wording. */
  approved?: boolean
}

export type Settings = {
  name: string
  role: string
  email: string
  whatsapp: string
  linkedin?: string
  instagram?: string
  years: number
  projects: number
  views: string
  clients: string[]
}
