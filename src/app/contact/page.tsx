'use client'

import { useState } from 'react'
import Image from 'next/image'
import Navbar from '@/components/Navigation/Navbar'
import AnimatedSection from '@/components/Common/AnimatedSection'
import Footer from '@/components/Layout/Footer'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    inquiryType: 'job-application'
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        inquiryType: 'job-application'
      })
    }, 2000)
  }

  return (
    <div className="bg-white">
      {/* Navigation */}
      <Navbar />

      <main className="pt-24">
        {/* Hero Banner */}
        <section className="bg-gradient-to-br from-gerdin-green-600 to-gerdin-green-800 text-white py-16 lg:py-24">
          <div className="container mx-auto text-center">
            <AnimatedSection animation="fade-in-up">
              <h1 className="text-4xl lg:text-6xl font-heading font-bold mb-6">
                Contact Us
              </h1>
              <p className="text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed">
                Get in touch with our team of recruitment professionals
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Contact Information */}
        <AnimatedSection as="section" className="section-padding">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <AnimatedSection animation="fade-in-left">
                <div className="card p-8">
                  <h2 className="text-2xl font-heading font-bold text-gerdin-gray-900 mb-6">
                    Send Us a Message
                  </h2>

                  {submitStatus === 'success' && (
                    <div className="bg-gerdin-green-100 border border-gerdin-green-300 text-gerdin-green-700 px-4 py-3 rounded-lg mb-6">
                      Thank you for your message! We'll get back to you soon.
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gerdin-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gerdin-gray-300 rounded-lg focus:border-gerdin-green-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gerdin-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gerdin-gray-300 rounded-lg focus:border-gerdin-green-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gerdin-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gerdin-gray-300 rounded-lg focus:border-gerdin-green-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="inquiryType" className="block text-sm font-medium text-gerdin-gray-700 mb-2">
                          Inquiry Type
                        </label>
                        <select
                          id="inquiryType"
                          name="inquiryType"
                          value={formData.inquiryType}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gerdin-gray-300 rounded-lg focus:border-gerdin-green-500 focus:outline-none"
                        >
                          <option value="job-application">Job Application</option>
                          <option value="employer-inquiry">Employer Inquiry</option>
                          <option value="general-inquiry">General Inquiry</option>
                          <option value="partnership">Partnership Opportunity</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gerdin-gray-700 mb-2">
                        Subject *
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gerdin-gray-300 rounded-lg focus:border-gerdin-green-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gerdin-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 border border-gerdin-gray-300 rounded-lg focus:border-gerdin-green-500 focus:outline-none resize-vertical"
                        placeholder="Please provide details about your inquiry..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
                </div>
              </AnimatedSection>

              {/* Contact Information */}
              <AnimatedSection animation="fade-in-right">
                <div className="space-y-8">
                  {/* Company Info */}
                  <div className="card p-8">
                    <h3 className="text-xl font-heading font-semibold text-gerdin-gray-900 mb-6">
                      Contact Information
                    </h3>

                    <div className="space-y-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gerdin-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg className="w-6 h-6 text-gerdin-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gerdin-gray-900 mb-1">Office Address</h4>
                          <p className="text-gerdin-gray-600">
                            123 Recruitment Street<br />
                            Makati City, Metro Manila 1200<br />
                            Philippines
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gerdin-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg className="w-6 h-6 text-gerdin-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gerdin-gray-900 mb-1">Phone</h4>
                          <p className="text-gerdin-gray-600">+63 02-2560521</p>
                          <p className="text-gerdin-gray-600">+63 917-123-4567 (Mobile)</p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gerdin-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg className="w-6 h-6 text-gerdin-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gerdin-gray-900 mb-1">Email</h4>
                          <p className="text-gerdin-gray-600">gerdinmanpower@yahoo.com</p>
                          <p className="text-gerdin-gray-600">info@gerdinmanpower.com</p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gerdin-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg className="w-6 h-6 text-gerdin-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gerdin-gray-900 mb-1">Business Hours</h4>
                          <p className="text-gerdin-gray-600">
                            Monday - Friday: 8:00 AM - 6:00 PM<br />
                            Saturday: 9:00 AM - 3:00 PM<br />
                            Sunday: Closed
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Links */}
                  <div className="card p-8">
                    <h3 className="text-xl font-heading font-semibold text-gerdin-gray-900 mb-6">
                      Quick Actions
                    </h3>
                    <div className="space-y-4">
                      <a href="/job-openings" className="block w-full btn-primary text-center">
                        Browse Job Openings
                      </a>
                      <a href="mailto:gerdinmanpower@yahoo.com" className="block w-full btn-secondary text-center">
                        Send Direct Email
                      </a>
                      <a href="tel:+6322560521" className="block w-full btn-secondary text-center">
                        Call Us Now
                      </a>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </AnimatedSection>

        {/* Map Section */}
        <AnimatedSection as="section" className="bg-gerdin-gray-50 section-padding">
          <div className="container mx-auto">
            <AnimatedSection animation="fade-in-up" className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gerdin-dark-green mb-6 uppercase">
                Visit Our Office
              </h2>
              <p className="text-lg text-gerdin-gray-600 max-w-3xl mx-auto">
                Located in the heart of Makati City, our office is easily accessible by public transportation
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fade-in-up" className="card overflow-hidden">
              {/* Placeholder for map - in production, you would integrate with Google Maps */}
              <div className="h-96 bg-gerdin-gray-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gerdin-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-gerdin-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-gerdin-gray-900 mb-2">
                    Interactive Map
                  </h3>
                  <p className="text-gerdin-gray-600 mb-4">
                    Google Maps integration would be displayed here
                  </p>
                  <a
                    href="https://maps.google.com/maps?q=Makati+City,+Metro+Manila,+Philippines"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </AnimatedSection>

        {/* FAQ Section */}
        <AnimatedSection as="section" className="section-padding">
          <div className="container mx-auto">
            <AnimatedSection animation="fade-in-up" className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gerdin-dark-green mb-6 uppercase">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-gerdin-gray-600 max-w-3xl mx-auto">
                Quick answers to common questions about our services
              </p>
            </AnimatedSection>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {[
                {
                  question: "How do I apply for a job?",
                  answer: "You can browse our job openings page and apply directly through our website, or contact us with your resume and we'll match you with suitable positions."
                },
                {
                  question: "What documents do I need?",
                  answer: "Typically, you'll need your resume, valid passport, educational certificates, work experience certificates, and medical clearance. Specific requirements vary by job and destination country."
                },
                {
                  question: "How long does the process take?",
                  answer: "The recruitment process typically takes 2-6 months, depending on the position, documentation requirements, and visa processing times for the destination country."
                },
                {
                  question: "Do you charge placement fees?",
                  answer: "Our fee structure varies by position and destination. We provide transparent pricing and comply with all Philippine labor laws regarding recruitment fees."
                },
                {
                  question: "What support do you provide?",
                  answer: "We provide end-to-end support including job matching, documentation assistance, pre-departure orientation, and ongoing support during your employment abroad."
                },
                {
                  question: "Are you licensed?",
                  answer: "Yes, we are fully licensed by the Department of Migrant Workers (DMW) with certification valid until December 2028."
                }
              ].map((faq, index) => (
                <AnimatedSection key={index} animation="fade-in-up" className="card p-6">
                  <h3 className="font-heading font-semibold text-gerdin-gray-900 mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-gerdin-gray-600">
                    {faq.answer}
                  </p>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}