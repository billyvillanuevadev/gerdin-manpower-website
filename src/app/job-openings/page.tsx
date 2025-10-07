'use client'

import { useState, useMemo } from 'react'
import Navbar from '@/components/Navigation/Navbar'
import AnimatedSection from '@/components/Common/AnimatedSection'
import Footer from '@/components/Layout/Footer'

export default function JobOpeningsPage() {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  // Job data from the original HTML
  const allJobs = [
    {
      id: 1,
      title: 'Computer and Numerical Control (CNC) Operator',
      location: 'Taiwan',
      category: 'electronics',
      categoryLabel: 'Electronics',
      description: 'Looking for an experienced Computer and Numerical Control (CNC) Operator to join our growing team. Work with cutting-edge technologies.'
    },
    {
      id: 2,
      title: 'General Worker',
      location: 'Taiwan',
      category: 'electronics',
      categoryLabel: 'Electronics',
      description: 'Looking for an experienced General Worker to join our growing team. Work with cutting-edge technologies.'
    },
    {
      id: 3,
      title: 'Automotive Worker',
      location: 'Taiwan',
      category: 'electronics',
      categoryLabel: 'Electronics',
      description: 'Looking for an experienced Automotive Worker to join our growing team. Work with cutting-edge technologies.'
    },
    {
      id: 4,
      title: 'Engineers',
      location: 'Hungary, Romania, Saudi Arabia, Africa',
      category: 'construction',
      categoryLabel: 'Construction',
      description: 'Looking for an experienced Engineers to join our growing team. Work with cutting-edge technologies.'
    },
    {
      id: 5,
      title: 'Draftsman',
      location: 'Hungary, Romania, Saudi Arabia, Africa',
      category: 'construction',
      categoryLabel: 'Construction',
      description: 'Looking for an experienced Draftsman to join our growing team. Work with cutting-edge technologies.'
    },
    {
      id: 6,
      title: 'Electrician',
      location: 'Hungary, Romania, Saudi Arabia, Africa',
      category: 'construction',
      categoryLabel: 'Construction',
      description: 'Looking for an experienced Electrician to join our growing team. Work with cutting-edge technologies.'
    },
    {
      id: 7,
      title: 'Welders',
      location: 'Hungary, Romania, Saudi Arabia, Africa',
      category: 'construction',
      categoryLabel: 'Construction',
      description: 'Looking for an experienced Welders to join our growing team. Work with cutting-edge technologies.'
    },
    {
      id: 8,
      title: 'Plumber',
      location: 'Hungary, Romania, Saudi Arabia, Africa',
      category: 'construction',
      categoryLabel: 'Construction',
      description: 'Looking for an experienced Plumber to join our growing team. Work with cutting-edge technologies.'
    },
    {
      id: 9,
      title: 'Duct Fitter',
      location: 'Hungary, Romania, Saudi Arabia, Africa',
      category: 'construction',
      categoryLabel: 'Construction',
      description: 'Looking for an experienced Duct Fitter to join our growing team. Work with cutting-edge technologies.'
    },
    {
      id: 10,
      title: 'Piper Fitter',
      location: 'Hungary, Romania, Saudi Arabia, Africa',
      category: 'construction',
      categoryLabel: 'Construction',
      description: 'Looking for an experienced Piper Fitter to join our growing team. Work with cutting-edge technologies.'
    },
    {
      id: 11,
      title: 'Pipe Insulator Personnel',
      location: 'Hungary, Romania, Saudi Arabia, Africa',
      category: 'construction',
      categoryLabel: 'Construction',
      description: 'Looking for an experienced Pipe Insulator Personnel to join our growing team. Work with cutting-edge technologies.'
    },
    {
      id: 12,
      title: 'Steel Man',
      location: 'Hungary, Romania, Saudi Arabia, Africa',
      category: 'construction',
      categoryLabel: 'Construction',
      description: 'Looking for an experienced Steel Man to join our growing team. Work with cutting-edge technologies.'
    },
    {
      id: 13,
      title: 'Construction Worker',
      location: 'Hungary, Romania, Saudi Arabia, Africa',
      category: 'construction',
      categoryLabel: 'Construction',
      description: 'Looking for an experienced Construction Worker to join our growing team. Work with cutting-edge technologies.'
    },
    {
      id: 14,
      title: 'Waiter/Waitress',
      location: 'Turkiye',
      category: 'hospitality',
      categoryLabel: 'Hospitality and Leisure Industry',
      description: 'Looking for an experienced Waiter/Waitress to join our growing team. Work with cutting-edge technologies.'
    },
    {
      id: 15,
      title: 'Housekeeping',
      location: 'Turkiye',
      category: 'hospitality',
      categoryLabel: 'Hospitality and Leisure Industry',
      description: 'Looking for an experienced Housekeeping to join our growing team. Work with cutting-edge technologies.'
    },
    {
      id: 16,
      title: 'Public Area Attendant',
      location: 'Turkiye',
      category: 'hospitality',
      categoryLabel: 'Hospitality and Leisure Industry',
      description: 'Looking for an experienced Public Area Attendant to join our growing team. Work with cutting-edge technologies.'
    },
    {
      id: 17,
      title: 'Lifeguards',
      location: 'Turkiye',
      category: 'hospitality',
      categoryLabel: 'Hospitality and Leisure Industry',
      description: 'Looking for an experienced Lifeguards to join our growing team. Work with cutting-edge technologies.'
    }
  ]

  // Filter jobs based on selected filters
  const filteredJobs = useMemo(() => {
    return allJobs.filter(job => {
      const matchesCategory = !selectedCategory || job.category === selectedCategory
      const matchesLocation = !selectedLocation || job.location.toLowerCase().includes(selectedLocation.toLowerCase())
      const matchesSearch = !searchTerm ||
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.categoryLabel.toLowerCase().includes(searchTerm.toLowerCase())

      return matchesCategory && matchesLocation && matchesSearch
    })
  }, [selectedCategory, selectedLocation, searchTerm, allJobs])

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'electronics':
        return 'bg-blue-100 text-blue-800'
      case 'construction':
        return 'bg-yellow-100 text-yellow-800'
      case 'hospitality':
        return 'bg-teal-100 text-teal-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }
  return (
    <div className="bg-white">
      {/* Navigation */}
      <Navbar />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[360px] lg:h-[360px] flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{backgroundImage: "url('https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80')"}}></div>

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>

          {/* Hero Content */}
          <div className="relative z-10 container mx-auto text-center text-white px-4">
            <AnimatedSection animation="fade-in-up">
              <h1 className="text-4xl lg:text-6xl font-heading font-bold mb-6">
                Job Openings
              </h1>
              <p className="text-xl lg:text-2xl mb-8 max-w-3xl mx-auto">
                Discover exciting career opportunities and take the next step in your professional journey.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Filter Section */}
        <section className="bg-gerdin-gray-50 py-8">
          <AnimatedSection animation="fade-in-section" className="container mx-auto">
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              <AnimatedSection animation="fade-in-up" className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                {/* Category Filter */}
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gerdin-gray-300 rounded-lg focus:ring-2 focus:ring-gerdin-green-500 focus:border-transparent"
                >
                  <option value="">All Categories</option>
                  <option value="electronics">Electronics</option>
                  <option value="construction">Construction</option>
                  <option value="hospitality">Hospitality</option>
                </select>

                {/* Location Filter */}
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="px-4 py-2 border border-gerdin-gray-300 rounded-lg focus:ring-2 focus:ring-gerdin-green-500 focus:border-transparent"
                >
                  <option value="">All Locations</option>
                  <option value="taiwan">Taiwan</option>
                  <option value="turkiye">Turkiye</option>
                  <option value="hungary">Hungary</option>
                  <option value="romania">Romania</option>
                  <option value="saudi arabia">Saudi Arabia</option>
                  <option value="africa">Africa</option>
                </select>
              </AnimatedSection>

              {/* Search */}
              <div className="relative w-full lg:w-auto">
                <input
                  type="text"
                  placeholder="Search jobs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full lg:w-80 px-4 py-2 pl-10 border border-gerdin-gray-300 rounded-lg focus:ring-2 focus:ring-gerdin-green-500 focus:border-transparent"
                />
                <svg className="w-5 h-5 text-gerdin-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
            </div>

            {/* Filter Results Count */}
            <div className="mt-4 text-center">
              <p className="text-gerdin-gray-600">
                Showing {filteredJobs.length} of {allJobs.length} available positions
                {selectedCategory && (
                  <span className="ml-2 inline-block px-2 py-1 bg-gerdin-green-100 text-gerdin-green-700 text-xs rounded-full">
                    Category: {selectedCategory}
                  </span>
                )}
                {selectedLocation && (
                  <span className="ml-2 inline-block px-2 py-1 bg-gerdin-blue-100 text-gerdin-blue-700 text-xs rounded-full">
                    Location: {selectedLocation}
                  </span>
                )}
                {searchTerm && (
                  <span className="ml-2 inline-block px-2 py-1 bg-gerdin-yellow-100 text-gerdin-yellow-700 text-xs rounded-full">
                    Search: "{searchTerm}"
                  </span>
                )}
              </p>
            </div>
          </AnimatedSection>
        </section>

        {/* Job Listings Section */}
        <section className="section-padding bg-white">
          <AnimatedSection animation="fade-in-section" className="container mx-auto">
            <div className="mb-8">
              <AnimatedSection animation="fade-in-up">
                <h2 className="text-2xl font-heading font-bold text-gerdin-gray-900 mb-2">Current Openings</h2>
                <p className="text-gerdin-gray-600">
                  {filteredJobs.length === 0 ? 'No positions found' : `Showing ${filteredJobs.length} available position${filteredJobs.length === 1 ? '' : 's'}`}
                </p>
              </AnimatedSection>
            </div>

            {/* Job Cards Grid */}
            {filteredJobs.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gerdin-gray-400 mb-4">
                  <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.063-5.66-2.729M6.343 7.343A8 8 0 1117.657 16.657M6.343 7.343L9.88 10.88m7.777 7.777L14.12 15.12"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gerdin-gray-600 mb-2">No jobs found</h3>
                <p className="text-gerdin-gray-500 mb-4">Try adjusting your filters to see more opportunities.</p>
                <button
                  onClick={() => {
                    setSelectedCategory('')
                    setSelectedLocation('')
                    setSearchTerm('')
                  }}
                  className="btn-secondary"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredJobs.map((job) => (
                  <AnimatedSection key={job.id} animation="fade-in-up" className="job-card card p-6 hover:shadow-xl transition-shadow duration-300">
                    <h3 className="job-title text-xl font-heading font-semibold text-gerdin-gray-900 mb-3">{job.title}</h3>
                    <p className="text-gerdin-blue-600 font-medium mb-2">Company Name</p>
                    <p className="text-sm text-gerdin-gray-500 mb-2">Posted September 12, 2025</p>
                    <p className="job-location text-sm text-gerdin-gray-600 mb-2">{job.location}</p>
                    <span className={`inline-block px-3 py-1 text-sm rounded-full mb-4 ${getCategoryColor(job.category)}`}>
                      {job.categoryLabel}
                    </span>
                    <p className="text-gerdin-gray-600 mb-6 text-sm">
                      {job.description}
                    </p>
                    <button className="apply-btn btn-primary w-full">Apply Now</button>
                  </AnimatedSection>
                ))}
              </div>
            )}
          </AnimatedSection>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-gerdin-gray-50">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gerdin-gray-900 mb-6">
              Don't See the Right Position?
            </h2>
            <p className="text-lg text-gerdin-gray-600 mb-8 max-w-2xl mx-auto">
              We're always looking for talented individuals. Submit your resume and we'll keep you in mind for future opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary">Submit Your Resume</a>
              <a href="/contact" className="btn-secondary">Contact Our Recruiters</a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}