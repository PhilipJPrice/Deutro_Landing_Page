import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'post', title: 'Blog post', type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: r => r.required()}),
    defineField({name: 'slug', type: 'slug', options: {source: 'title'}, validation: r => r.required()}),
    defineField({name: 'author', type: 'string', initialValue: 'Deutro Team',
  validation: r => r.required()}),
    defineField({name: 'publishedAt', type: 'datetime', validation: r => r.required()}),
    defineField({name: 'excerpt', title: 'Excerpt / meta description', type: 'text',
      validation: r => r.required().max(160)}),
    defineField({name: 'image', type: 'image', options: {hotspot: true},
      fields: [{name: 'alt', type: 'string'}]}),
    defineField({name: 'body', type: 'array', of: [
      {type: 'block'},
      {type: 'image', fields: [{name: 'alt', type: 'string'}]}
    ]})
  ]
})
