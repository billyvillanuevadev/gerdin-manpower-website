import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'navigation',
  title: 'Navigation',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Navigation Title',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'menuItems',
      title: 'Menu Items',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'menuItem',
          title: 'Menu Item',
          fields: [
            {name: 'label', type: 'string', title: 'Label', validation: Rule => Rule.required()},
            {name: 'href', type: 'string', title: 'Link/Path', validation: Rule => Rule.required()},
            {name: 'order', type: 'number', title: 'Order', validation: Rule => Rule.required().min(1)},
            {name: 'isActive', type: 'boolean', title: 'Is Active', initialValue: true}
          ],
          preview: {
            select: {
              title: 'label',
              subtitle: 'href',
              order: 'order'
            },
            prepare(selection) {
              const {title, subtitle, order} = selection
              return {
                title: `${order}. ${title}`,
                subtitle: subtitle
              }
            }
          }
        }
      ]
    }),
    defineField({
      name: 'isMainNavigation',
      title: 'Is Main Navigation',
      type: 'boolean',
      initialValue: false
    })
  ],
  preview: {
    select: {
      title: 'title',
      isMain: 'isMainNavigation'
    },
    prepare(selection) {
      const {title, isMain} = selection
      return {
        title: title,
        subtitle: isMain ? 'Main Navigation' : 'Secondary Navigation'
      }
    }
  }
})