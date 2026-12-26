import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', initialValue: 'Rameen Fatima' }),
    defineField({ name: 'role', type: 'string', initialValue: 'Video editor and motion designer' }),
    defineField({ name: 'email', type: 'string' }),
    defineField({ name: 'whatsapp', title: 'WhatsApp number', type: 'string', description: 'With country code, e.g. +92 324 7666802' }),
    defineField({ name: 'linkedin', title: 'LinkedIn link', type: 'url' }),
    defineField({ name: 'instagram', title: 'Instagram link', type: 'url' }),
    defineField({ name: 'years', title: 'Years of experience', type: 'number' }),
    defineField({ name: 'projects', title: 'Projects delivered', type: 'number' }),
    defineField({ name: 'views', title: 'Views (e.g. 500K+)', type: 'string' }),
    defineField({ name: 'clients', title: 'Client names (logo strip)', type: 'array', of: [{ type: 'string' }] }),
  ],
})
