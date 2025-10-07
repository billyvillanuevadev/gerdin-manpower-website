import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'companyInfo',
  title: 'Company Information',
  type: 'document',
  fields: [
    defineField({
      name: 'companyName',
      title: 'Company Name',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'tagline',
      title: 'Company Tagline',
      type: 'string'
    }),
    defineField({
      name: 'description',
      title: 'Company Description',
      type: 'text'
    }),
    defineField({
      name: 'logo',
      title: 'Company Logo',
      type: 'image',
      options: {
        hotspot: true,
      }
    }),
    defineField({
      name: 'address',
      title: 'Office Address',
      type: 'text',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'fax',
      title: 'Fax Number',
      type: 'string'
    }),
    defineField({
      name: 'email',
      title: 'Email Address',
      type: 'string',
      validation: Rule => Rule.required().email()
    }),
    defineField({
      name: 'businessHours',
      title: 'Business Hours',
      type: 'object',
      fields: [
        {name: 'weekdays', type: 'string', title: 'Weekdays'},
        {name: 'saturday', type: 'string', title: 'Saturday'},
        {name: 'sunday', type: 'string', title: 'Sunday'}
      ]
    }),
    defineField({
      name: 'mapEmbedUrl',
      title: 'Google Maps Embed URL',
      type: 'url'
    }),
    defineField({
      name: 'mapCoordinates',
      title: 'Map Coordinates',
      type: 'object',
      fields: [
        {name: 'lat', type: 'number', title: 'Latitude'},
        {name: 'lng', type: 'number', title: 'Longitude'}
      ]
    })
  ],
  preview: {
    select: {
      title: 'companyName',
      subtitle: 'tagline'
    }
  }
})