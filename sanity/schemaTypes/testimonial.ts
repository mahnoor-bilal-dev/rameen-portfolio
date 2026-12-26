import { defineField, defineType } from 'sanity'

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Client name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'quote', type: 'text', rows: 3, validation: (r) => r.required() }),
    defineField({
      name: 'approved',
      title: 'Client approved this wording',
      type: 'boolean',
      initialValue: false,
      description: 'Only approved quotes are shown once at least one is approved.',
    }),
    defineField({ name: 'orderRank', title: 'Order', type: 'number' }),
  ],
})
