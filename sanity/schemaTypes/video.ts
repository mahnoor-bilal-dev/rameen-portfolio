import { defineField, defineType } from 'sanity'

export const video = defineType({
  name: 'video',
  title: 'Video',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() }),
    defineField({
      name: 'youtubeUrl',
      title: 'YouTube link',
      type: 'url',
      description: 'Paste the link of the unlisted video, e.g. https://youtu.be/… or https://youtube.com/shorts/…',
    }),
    defineField({ name: 'category', type: 'reference', to: [{ type: 'category' }], validation: (r) => r.required() }),
    defineField({
      name: 'aspect',
      title: 'Shape',
      type: 'string',
      options: { list: [{ title: 'Vertical 9:16', value: '9:16' }, { title: 'Wide 16:9', value: '16:9' }], layout: 'radio' },
      initialValue: '9:16',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'featured', title: 'Show on Home page', type: 'boolean', initialValue: false }),
    defineField({ name: 'description', title: 'One-line description', type: 'string' }),
    defineField({ name: 'client', type: 'string' }),
    defineField({ name: 'whatIDid', title: 'What I did', type: 'string' }),
    defineField({ name: 'tools', type: 'string', initialValue: 'Premiere Pro, After Effects' }),
    defineField({
      name: 'thumbnail',
      title: 'Custom thumbnail (optional)',
      type: 'image',
      description: 'Leave empty to use the YouTube thumbnail.',
      options: { hotspot: true },
    }),
    defineField({ name: 'orderRank', title: 'Order', type: 'number', description: 'Lower numbers show first.' }),
  ],
  preview: { select: { title: 'title', subtitle: 'category.title' } },
})
