import type { Settings, Testimonial, Video } from './types'

/*
 * Sample content. The site uses this until Sanity is connected
 * (see README). Once Sanity is connected, everything is edited in /studio.
 */

export const categories = ['Short-form', 'Long-form & docs', 'Motion design', 'Brand & ads']

export const seedVideos: Video[] = [
  { id: 'v1', slug: 'saas-website-animation', title: 'SaaS Website Animation', category: 'Motion design', aspect: '16:9', description: 'UI animation and motion graphics for a SaaS product site.', whatIDid: 'Motion design, UI animation, sound design', tools: 'After Effects, Premiere Pro', featured: true },
  { id: 'v2', slug: 'podcast-short', title: 'Podcast Short', category: 'Short-form', aspect: '9:16', description: 'Kinetic typography and motion graphics over a podcast clip.', whatIDid: 'Edit, captions, kinetic type', tools: 'Premiere Pro, After Effects', featured: true },
  { id: 'v3', slug: 'vox-style-explainer', title: 'VOX-style Explainer', category: 'Motion design', aspect: '9:16', description: 'Animated explainer with archive footage, maps and type.', whatIDid: 'Script edit, motion design, sound', tools: 'After Effects, Premiere Pro', featured: true },
  { id: 'v4', slug: 'creator-youtube-edit', title: 'Creator-style YouTube Edit', category: 'Long-form & docs', aspect: '16:9', description: 'Fast pacing, b-roll and on-screen graphics for a creator.', whatIDid: 'Edit, b-roll, graphics', tools: 'Premiere Pro, After Effects', featured: true },
  { id: 'v5', slug: 'short-form-documentary', title: 'Short-form Documentary', category: 'Long-form & docs', aspect: '9:16', description: 'Visual storytelling and motion graphics, cut for vertical.', whatIDid: 'Story edit, motion graphics, colour', tools: 'Premiere Pro, After Effects', featured: true },
  { id: 'v6', slug: 'short-form-video-ad', title: 'Short-form Video Ad', category: 'Brand & ads', aspect: '9:16', description: 'A social ad with motion graphics built to convert.', whatIDid: 'Edit, motion graphics, sound', tools: 'Premiere Pro, After Effects', featured: true },
  { id: 'v7', slug: 'educational-short', title: 'Educational Short', category: 'Short-form', aspect: '9:16', description: 'Kinetic type and motion design that teaches in seconds.', whatIDid: 'Edit, kinetic type', tools: 'After Effects', featured: true },
  { id: 'v8', slug: 'product-animation', title: 'Apple-style Product Animation', category: 'Motion design', aspect: '16:9', description: 'Minimal product animation with clean type.', whatIDid: 'Motion design, type', tools: 'After Effects', featured: true },
  { id: 'v9', slug: 'real-estate-video', title: 'Real Estate Video', category: 'Brand & ads', aspect: '16:9', description: 'A property walkthrough with smooth transitions and music.', whatIDid: 'Edit, colour, music', tools: 'Premiere Pro', featured: true },
  { id: 'v10', slug: 'reel-animated-captions', title: 'Reel with Animated Captions', category: 'Short-form', aspect: '9:16', description: 'A social reel with animated captions and sound design.', whatIDid: 'Edit, captions, sound design', tools: 'Premiere Pro, After Effects', featured: true },
]

/*
 * Draft quotes written as placeholders. Ask each client to confirm or
 * rewrite theirs, then set approved: true (or switch it on in Sanity).
 * While none are approved, the site shows them with a "draft" note.
 */
export const seedTestimonials: Testimonial[] = [
  { id: 't1', name: 'Richard Yu', quote: 'Rameen gets the pacing right on the first cut. My videos feel tighter, and people actually watch them to the end.' },
  { id: 't2', name: 'Portfolio Breakdown', quote: 'Clean motion graphics, quick turnarounds and almost no hand-holding. She understands the format.' },
  { id: 't3', name: 'Steve Walterman Law Office', quote: 'She took a dry legal topic and made it easy to follow. Professional, on time and great to work with.' },
  { id: 't4', name: 'Dr. Rishi Sharma', quote: 'Complex medical ideas, explained simply on screen. Her captions and visuals made our content far more watchable.' },
  { id: 't5', name: 'Nvisage', quote: 'Smooth, on-brand animation that made our product easy to understand. Every revision came back fast.' },
  { id: 't6', name: 'Sudz Detailing', quote: 'Our reels finally look as good as our work. Sharp edits, great music choices and fast delivery.' },
  { id: 't7', name: 'YouTube Skool', quote: 'Reliable, creative and quick. She handled a steady stream of edits without ever dropping quality.' },
]

export const seedSettings: Settings = {
  name: 'Rameen Fatima',
  role: 'Video editor and motion designer',
  email: 'rameenfatima701@gmail.com',
  whatsapp: '+92 324 7666802',
  linkedin: 'https://www.linkedin.com/in/rameen-fatima-525b73379',
  instagram: '',
  years: 4,
  projects: 400,
  views: '500K+',
  clients: ['Richard Yu', 'Portfolio Breakdown', 'Steve Walterman Law Office', 'Dr. Rishi Sharma', 'Nvisage', 'Sudz Detailing', 'YouTube Skool'],
}
