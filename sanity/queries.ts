import { defineQuery } from 'next-sanity'

export const videosQuery = defineQuery(`*[_type == "video"] | order(orderRank asc, _createdAt desc){
  "id": _id,
  "slug": slug.current,
  title,
  "category": category->title,
  aspect,
  youtubeUrl,
  "thumbnail": thumbnail.asset->url,
  client,
  description,
  whatIDid,
  tools,
  featured
}`)

export const categoriesQuery = defineQuery(`*[_type == "category"] | order(orderRank asc){ title }`)

export const testimonialsQuery = defineQuery(`*[_type == "testimonial"] | order(orderRank asc){
  "id": _id, name, quote, approved
}`)

export const settingsQuery = defineQuery(`*[_type == "siteSettings"][0]{
  name, role, email, whatsapp, linkedin, instagram, years, projects, views, clients
}`)
