import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'jobOpening',
  title: 'Job Openings',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Job Title',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'company',
      title: 'Company Name',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'location',
      title: 'Job Location',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'category',
      title: 'Job Category',
      type: 'string',
      options: {
        list: [
          {title: 'Electronics', value: 'electronics'},
          {title: 'Construction', value: 'construction'},
          {title: 'Technology', value: 'technology'},
          {title: 'Healthcare', value: 'healthcare'},
          {title: 'Finance', value: 'finance'},
          {title: 'Manufacturing', value: 'manufacturing'},
          {title: 'Domestic', value: 'domestic'},
          {title: 'Hospitality and Leisure Industry', value: 'hospitality'},
          {title: 'Technical', value: 'technical'},
        ]
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'description',
      title: 'Job Description',
      type: 'text',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'requirements',
      title: 'Job Requirements',
      type: 'array',
      of: [{type: 'string'}]
    }),
    defineField({
      name: 'benefits',
      title: 'Benefits',
      type: 'array',
      of: [{type: 'string'}]
    }),
    defineField({
      name: 'salary',
      title: 'Salary Range',
      type: 'string'
    }),
    defineField({
      name: 'employmentType',
      title: 'Employment Type',
      type: 'string',
      options: {
        list: [
          {title: 'Full-time', value: 'fulltime'},
          {title: 'Part-time', value: 'parttime'},
          {title: 'Contract', value: 'contract'},
          {title: 'Temporary', value: 'temporary'}
        ]
      },
      initialValue: 'fulltime'
    }),
    defineField({
      name: 'postedDate',
      title: 'Posted Date',
      type: 'datetime',
      initialValue: () => new Date().toISOString()
    }),
    defineField({
      name: 'expiryDate',
      title: 'Expiry Date',
      type: 'datetime'
    }),
    defineField({
      name: 'isActive',
      title: 'Is Active',
      type: 'boolean',
      initialValue: true
    }),
    defineField({
      name: 'featured',
      title: 'Featured Job',
      type: 'boolean',
      initialValue: false
    })
  ],
  preview: {
    select: {
      title: 'title',
      company: 'company',
      location: 'location',
      active: 'isActive'
    },
    prepare(selection) {
      const {title, company, location, active} = selection
      return {
        title: title,
        subtitle: `${company} - ${location} ${active ? '' : '(Inactive)'}`
      }
    }
  },
  orderings: [
    {
      title: 'Posted Date (newest first)',
      name: 'postedDateDesc',
      by: [
        {field: 'postedDate', direction: 'desc'}
      ]
    },
    {
      title: 'Featured Jobs',
      name: 'featuredFirst',
      by: [
        {field: 'featured', direction: 'desc'},
        {field: 'postedDate', direction: 'desc'}
      ]
    }
  ]
})