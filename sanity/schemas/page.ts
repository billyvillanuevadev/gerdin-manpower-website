import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'page',
  title: 'Pages',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Page Title',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
      rows: 3,
      validation: Rule => Rule.max(160)
    }),
    defineField({
      name: 'bannerImage',
      title: 'Banner Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'bannerTitle',
      title: 'Banner Title',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'bannerSubtitle',
      title: 'Banner Subtitle',
      type: 'text',
    }),
    defineField({
      name: 'content',
      title: 'Page Content',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'H1', value: 'h1'},
            {title: 'H2', value: 'h2'},
            {title: 'H3', value: 'h3'},
            {title: 'Quote', value: 'blockquote'},
          ],
          marks: {
            decorators: [
              {title: 'Strong', value: 'strong'},
              {title: 'Emphasis', value: 'em'},
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  {
                    name: 'href',
                    type: 'url',
                    title: 'Url'
                  }
                ]
              }
            ]
          }
        },
        {
          type: 'image',
          options: {hotspot: true}
        }
      ]
    }),
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'splitSection',
          title: 'Split Section',
          fields: [
            {name: 'title', type: 'string', title: 'Section Title'},
            {name: 'content', type: 'text', title: 'Content'},
            {name: 'image', type: 'image', title: 'Image', options: {hotspot: true}},
            {name: 'imagePosition', type: 'string', title: 'Image Position', options: {list: ['left', 'right']}, initialValue: 'right'}
          ]
        },
        {
          type: 'object',
          name: 'advantageGrid',
          title: 'Advantage Grid',
          fields: [
            {name: 'title', type: 'string', title: 'Section Title'},
            {
              name: 'advantages',
              type: 'array',
              title: 'Advantages',
              of: [
                {
                  type: 'object',
                  fields: [
                    {name: 'title', type: 'string', title: 'Title'},
                    {name: 'description', type: 'text', title: 'Description'},
                    {name: 'image', type: 'image', title: 'Image', options: {hotspot: true}}
                  ]
                }
              ]
            }
          ]
        }
      ]
    }),
    defineField({
      name: 'isPublished',
      title: 'Published',
      type: 'boolean',
      initialValue: false
    })
  ],
  preview: {
    select: {
      title: 'title',
      slug: 'slug.current',
      published: 'isPublished'
    },
    prepare(selection) {
      const {title, slug, published} = selection
      return {
        title: title,
        subtitle: `/${slug} ${published ? '(Published)' : '(Draft)'}`
      }
    }
  }
})