import {defineField, defineType} from 'sanity'
import {CommentIcon} from '@sanity/icons/Comment'

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  icon: CommentIcon,
  fields: [
    defineField({name: 'quote', type: 'text', rows: 5, validation: (rule) => rule.required()}),
    defineField({name: 'author', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'relationship', type: 'string'}),
    defineField({
      name: 'source',
      type: 'string',
      options: {list: [{title: 'Google review', value: 'google'}, {title: 'Parent testimonial', value: 'parent'}], layout: 'radio'},
      initialValue: 'google',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'rating', type: 'number', validation: (rule) => rule.min(1).max(5)}),
    defineField({name: 'reviewDate', type: 'date'}),
    defineField({name: 'sourceUrl', title: 'Review Source URL', type: 'url', validation: (rule) => rule.uri({scheme: ['http', 'https']})}),
    defineField({name: 'featured', type: 'boolean', initialValue: false}),
    defineField({name: 'sortOrder', type: 'number', initialValue: 100}),
  ],
  preview: {
    select: {title: 'author', subtitle: 'quote'},
  },
})
