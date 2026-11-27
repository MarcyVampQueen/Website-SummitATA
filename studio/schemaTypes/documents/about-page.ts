import {defineField, defineType} from 'sanity'
import {UserIcon} from '@sanity/icons/User'

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About Us Page',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'intro', type: 'text', rows: 4}),
    defineField({name: 'instructorName', type: 'string'}),
    defineField({name: 'instructorTitle', type: 'string'}),
    defineField({name: 'instructorRank', type: 'string'}),
    defineField({name: 'instructorBio', type: 'text', rows: 10}),
    defineField({
      name: 'instructorImage',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Alternative Text', type: 'string'})],
    }),
    defineField({name: 'requirementsHeading', type: 'string'}),
    defineField({name: 'requirementsText', type: 'text', rows: 6}),
    defineField({name: 'ataHeading', type: 'string'}),
    defineField({name: 'ataText', type: 'text', rows: 8}),
    defineField({name: 'ataUrl', type: 'url', validation: (rule) => rule.uri({scheme: ['https']})}),
    defineField({name: 'facilityHeading', type: 'string'}),
    defineField({name: 'facilityText', type: 'text', rows: 6}),
    defineField({
      name: 'facilityImage',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Alternative Text', type: 'string'})],
    }),
  ],
})
