import {defineArrayMember, defineField, defineType} from 'sanity'
import {HelpCircleIcon} from '@sanity/icons/HelpCircle'

export const whatToExpect = defineType({
  name: 'whatToExpect',
  title: 'What to Expect Page',
  type: 'document',
  icon: HelpCircleIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'intro', type: 'text', rows: 4}),
    defineField({
      name: 'steps',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'body', type: 'text', rows: 5, validation: (rule) => rule.required()}),
          ],
          preview: {select: {title: 'title'}},
        }),
      ],
      validation: (rule) => rule.min(3),
    }),
    defineField({name: 'closingHeading', type: 'string'}),
    defineField({name: 'closingText', type: 'text', rows: 3}),
  ],
})
