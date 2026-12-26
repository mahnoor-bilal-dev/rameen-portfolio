import { client } from '@/sanity/client'
import { categoriesQuery, settingsQuery, testimonialsQuery, videosQuery } from '@/sanity/queries'
import { categories as seedCategories, seedSettings, seedTestimonials, seedVideos } from './seed'
import type { Settings, Testimonial, Video } from './types'

/*
 * Every page reads its content through these functions.
 * With Sanity connected they read from Sanity (refreshed every 60 seconds);
 * without it they fall back to the sample content in lib/seed.ts.
 */

const opts = { next: { revalidate: 60 } }

async function safeFetch<T>(query: string, fallback: T): Promise<T> {
  if (!client) return fallback
  try {
    const data = await client.fetch<T>(query, {}, opts)
    return data ?? fallback
  } catch (err) {
    console.error('Sanity fetch failed, using sample content:', err)
    return fallback
  }
}

export async function getVideos(): Promise<Video[]> {
  const videos = await safeFetch<Video[]>(videosQuery, seedVideos)
  return videos.length ? videos : seedVideos
}

export async function getFeaturedVideos(): Promise<Video[]> {
  const videos = await getVideos()
  const featured = videos.filter((v) => v.featured)
  return featured.length ? featured : videos
}

export async function getCategories(): Promise<string[]> {
  const rows = await safeFetch<{ title: string }[]>(categoriesQuery, seedCategories.map((title) => ({ title })))
  return rows.length ? rows.map((r) => r.title) : seedCategories
}

export async function getTestimonials(): Promise<{ items: Testimonial[]; drafts: boolean }> {
  const all = await safeFetch<Testimonial[]>(testimonialsQuery, seedTestimonials)
  const list = all.length ? all : seedTestimonials
  const approved = list.filter((t) => t.approved)
  return approved.length ? { items: approved, drafts: false } : { items: list, drafts: true }
}

export async function getSettings(): Promise<Settings> {
  const s = await safeFetch<Partial<Settings> | null>(settingsQuery, null)
  if (!s) return seedSettings
  const merged = { ...seedSettings }
  for (const [k, v] of Object.entries(s)) {
    if (v !== null && v !== undefined && v !== '') (merged as Record<string, unknown>)[k] = v
  }
  return merged
}

export function whatsappLink(number: string, text?: string) {
  const digits = number.replace(/\D/g, '')
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`
}
