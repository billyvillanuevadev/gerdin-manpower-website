import Image from 'next/image'
import Navbar from '@/components/Navigation/Navbar'
import AnimatedSection from '@/components/Common/AnimatedSection'
import Footer from '@/components/Layout/Footer'

export const metadata = {
  title: 'Who We Serve and Place - Gerdin Manpower Inc.',
  description: 'Learn about the industries and professionals we serve at Gerdin Manpower Inc.',
}

export default function WhoWeServePage() {
  return (
    <div className="bg-white">
      {/* Navigation */}
      <Navbar />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[360px] lg:h-[360px] flex items-center justify-center text-white overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{backgroundImage: "url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80')"}}></div>

          {/* Dark overlay for better text readability */}
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>

          {/* Hero Content */}
          <div className="relative z-10 container mx-auto text-center px-4">
            <AnimatedSection animation="fade-in-up">
              <h1 className="text-4xl lg:text-6xl font-heading font-bold mb-6">
                Who We Serve and Place
              </h1>
              <p className="text-xl lg:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
                Connecting talent across diverse industries with opportunities that match their skills and aspirations.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Split Section - Company Description */}
        <AnimatedSection as="section" className="split-section">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <AnimatedSection animation="fade-in-left">
                <div className="prose prose-lg max-w-none">
                  <p className="text-gerdin-gray-600 text-lg leading-relaxed">
                    Gerdin International Manpower, Inc. is committed to providing satisfaction to its client employers, both companies and individuals, in countries across Asia, Africa and Europe by ensuring that they receive the best candidates who possess the necessary skills and experience tailored-fit to their specific requirements. Gerdin aims to build long-term partnerships to its clients based on trust and mutual success by providing exceptional service, maintain open communication, and continuously improving its recruitment approaches to meet evolving client demands.
                  </p>
                </div>
              </AnimatedSection>
              {/* Image */}
              <AnimatedSection animation="fade-in-right">
                <div className="aspect-w-16 aspect-h-12 rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                    alt="Gerdin International Operations"
                    width={1000}
                    height={600}
                    className="w-full h-80 object-cover"
                  />
                </div>
              </AnimatedSection>
            </div>
          </div>
        </AnimatedSection>

        {/* Locations Section */}
        <section className="section-padding bg-gerdin-gray-50">
          <AnimatedSection animation="fade-in-section" className="container mx-auto">
            <div className="text-center mb-16">
              <AnimatedSection animation="fade-in-up">
                <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gerdin-gray-900 mb-4">
                  Where We Place Our Workers
                </h2>
              </AnimatedSection>
            </div>

            {/* Regions Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              {/* Asia */}
              <AnimatedSection animation="fade-in-up" className="card p-8 text-center">
                <h3 className="text-2xl font-heading font-semibold text-gerdin-dark-green mb-6 uppercase">ASIA</h3>
                <ul className="space-y-3 text-gerdin-gray-600">
                  <li>Brunei Darussalam</li>
                  <li>Hongkong</li>
                  <li>Kingdom of Saudi Arabia</li>
                  <li>Singapore</li>
                  <li>Taiwan</li>
                </ul>
              </AnimatedSection>

              {/* Africa */}
              <AnimatedSection animation="fade-in-up" className="card p-8 text-center">
                <h3 className="text-2xl font-heading font-semibold text-gerdin-dark-green mb-6 uppercase">AFRICA</h3>
                <ul className="space-y-3 text-gerdin-gray-600">
                  <li>Egypt</li>
                  <li>Ethiopia</li>
                  <li>Tanzania</li>
                </ul>
              </AnimatedSection>

              {/* Europe */}
              <AnimatedSection animation="fade-in-up" className="card p-8 text-center">
                <h3 className="text-2xl font-heading font-semibold text-gerdin-dark-green mb-6 uppercase">EUROPE</h3>
                <ul className="space-y-3 text-gerdin-gray-600">
                  <li>Hungary</li>
                  <li>Turkiye</li>
                  <li>Slovenia</li>
                  <li>Romania</li>
                  <li>Belgium</li>
                </ul>
              </AnimatedSection>
            </div>

            {/* Google Map */}
            <AnimatedSection animation="fade-in-up">
              <div className="rounded-xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/d/u/0/embed?mid=1qHR5tj-adG9Hx6b8FISMjml40x9Zgfw&ehbc=2E312F&noprof=1&ll=26.04860527560477%2C65.25751120013287&z=3"
                  width="100%"
                  height="600"
                  className="border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </AnimatedSection>
          </AnimatedSection>
        </section>

        {/* Worker Categories Section */}
        <section className="section-padding bg-white">
          <AnimatedSection animation="fade-in-section" className="container mx-auto">
            <div className="text-center mb-16">
              <AnimatedSection animation="fade-in-up">
                <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gerdin-gray-900 mb-4">
                  Categories of Workers We Place
                </h2>
              </AnimatedSection>
            </div>

            {/* Categories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Factory Workers */}
              <AnimatedSection animation="fade-in-up" className="card p-8 text-center">
                <div className="w-16 h-16 bg-gerdin-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-gerdin-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-heading font-semibold text-gerdin-gray-900 mb-4">FACTORY WORKERS</h3>
                <p className="text-gerdin-gray-600">in the fields of electronics, product assembly and servicing, fabrication and molding, automotive/ mechanical, and surface mounting technology.</p>
              </AnimatedSection>

              {/* Construction Workers */}
              <AnimatedSection animation="fade-in-up" className="card p-8 text-center">
                <div className="w-16 h-16 bg-gerdin-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-gerdin-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-heading font-semibold text-gerdin-gray-900 mb-4">CONSTRUCTION WORKERS</h3>
                <p className="text-gerdin-gray-600">in the fields of civil/structural works, electro-mechanical workers, earth works as well as railway construction.</p>
              </AnimatedSection>

              {/* Professionals */}
              <AnimatedSection animation="fade-in-up" className="card p-8 text-center">
                <div className="w-16 h-16 bg-gerdin-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-gerdin-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-heading font-semibold text-gerdin-gray-900 mb-4">PROFESSIONALS</h3>
                <p className="text-gerdin-gray-600">in the fields of engineering, accounting, medical and education.</p>
              </AnimatedSection>

              {/* Service Workers */}
              <AnimatedSection animation="fade-in-up" className="card p-8 text-center">
                <div className="w-16 h-16 bg-gerdin-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-gerdin-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-heading font-semibold text-gerdin-gray-900 mb-4">SERVICE WORKERS</h3>
                <p className="text-gerdin-gray-600">in the fields of hotel and restaurant, caregiving, domestic works, and cleaning and maintenance.</p>
              </AnimatedSection>
            </div>
          </AnimatedSection>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-gerdin-gray-50">
          <AnimatedSection animation="fade-in-section" className="container mx-auto text-center">
            <AnimatedSection animation="fade-in-up">
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gerdin-gray-900 mb-6">
                Ready to Find Your Perfect Match?
              </h2>
              <p className="text-lg text-gerdin-gray-600 mb-8 max-w-2xl mx-auto">
                Whether you're looking for talent or seeking your next opportunity, we're here to help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/job-openings" className="btn-primary">View Current Openings</a>
                <a href="/contact" className="btn-secondary">Contact Our Team</a>
              </div>
            </AnimatedSection>
          </AnimatedSection>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}