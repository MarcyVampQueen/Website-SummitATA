import {defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({name: 'schoolName', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'tagline', type: 'string'}),
    defineField({name: 'phone', type: 'string'}),
    defineField({name: 'email', type: 'string'}),
    defineField({name: 'address', type: 'text', rows: 3}),
    defineField({name: 'trialUrl', type: 'url', validation: (rule) => rule.uri({scheme: ['http', 'https']})}),
    defineField({name: 'trialLabel', type: 'string'}),
    defineField({name: 'googleMapsUrl', type: 'url', validation: (rule) => rule.uri({scheme: ['http', 'https']})}),
    defineField({name: 'googleMapEmbedUrl', type: 'url', validation: (rule) => rule.uri({scheme: ['http', 'https']})}),
    defineField({name: 'googleReviewsUrl', type: 'url', validation: (rule) => rule.uri({scheme: ['http', 'https']})}),
    defineField({name: 'googleRating', title: 'Google Rating Snapshot', type: 'number', validation: (rule) => rule.min(0).max(5)}),
    defineField({name: 'googleReviewCount', title: 'Google Review Count Snapshot', type: 'number', validation: (rule) => rule.integer().min(0)}),
    defineField({name: 'googleRatingCheckedAt', title: 'Rating Snapshot Date', type: 'date'}),
    defineField({
      name: 'socialLinks',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'platform', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'url', type: 'url', validation: (rule) => rule.required().uri({scheme: ['http', 'https']})}),
          ],
        },
      ],
    }),
    defineField({
      name: 'logo',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Alternative Text', type: 'string', validation: (rule) => rule.required()})],
    }),
  ],
})
