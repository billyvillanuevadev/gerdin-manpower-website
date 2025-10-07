import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navigation/Navbar'
import HeroSection from '@/components/Hero/HeroSection'
import AnimatedSection from '@/components/Common/AnimatedSection'
import Footer from '@/components/Layout/Footer'

export default function HomePage() {
  return (
    <div className="bg-white">
      <main>
        {/* Hero Section with Video Background */}
        <section className="hero-video flex items-center justify-center">
          {/* Navigation */}
          <Navbar isHomepage={true} />

          {/* Hero Content */}
          <HeroSection />
        </section>

        {/* Split Section Component - About Our Company */}
        <AnimatedSection as="section" className="split-section">
          <div className="container mx-auto">
            <AnimatedSection animation="fade-in-up">
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gerdin-dark-green text-center mb-16 uppercase">
                About Our Company
              </h2>
            </AnimatedSection>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <AnimatedSection animation="fade-in-left" className="order-2 lg:order-1">
                <div className="aspect-w-16 aspect-h-12 rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                    alt="About Gerdin Manpower Inc."
                    width={1000}
                    height={600}
                    className="w-full h-80 object-cover"
                  />
                </div>
              </AnimatedSection>

              {/* Content */}
              <AnimatedSection animation="fade-in-right" className="order-1 lg:order-2">
                <div className="prose prose-lg max-w-none">
                  <p className="text-gerdin-gray-600 text-lg leading-relaxed">
                    Gerdin International Manpower, Inc. is an active private recruitment agency specializing in the sourcing, screening, selection, and placement of professionals, skilled and semi-skilled Filipino manpower to its client employers in countries across Asia, Africa and Europe.
                  </p>
                  <p className="text-gerdin-gray-600 text-lg leading-relaxed mt-6">
                    With a license just recently renewed by the Department of Migrant Workers (DMW) which will be effective until December 2028, Gerdin is supported by a team of professionals possessing over 28 years of collective experience in the field of recruitment.
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </AnimatedSection>

        {/* Tiles Grid Component - Mission & Vision */}
        <AnimatedSection as="section" className="tiles-grid">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Mission Tile */}
              <AnimatedSection animation="fade-in-left" className="card p-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gerdin-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-gerdin-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-gerdin-gray-900 mb-4 uppercase">Our Mission</h3>
                  <p className="text-gerdin-gray-600 text-lg leading-relaxed">
                    A firm commitment to deliver quality manpower recruitment services to client-employers while ensuring the welfare of recruited Filipino workers.
                  </p>
                </div>
              </AnimatedSection>

              {/* Vision Tile */}
              <AnimatedSection animation="fade-in-right" className="card p-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gerdin-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-gerdin-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-gerdin-gray-900 mb-4 uppercase">Our Vision</h3>
                  <p className="text-gerdin-gray-600 text-lg leading-relaxed">
                    To be the leading bridge between global opportunities and the hardworking Filipino, empowering lives through honest service, guided by truth, integrity, and faith in God — building a secure future for every Filipino family, one job at a time.
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </AnimatedSection>

        {/* Item Grid Component - Our Team */}
        <AnimatedSection as="section" className="item-grid">
          <div className="container mx-auto">
            {/* Section Header */}
            <div className="text-center mb-16">
              <AnimatedSection animation="fade-in-up">
                <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gerdin-dark-green mb-6 uppercase">
                  Our Team
                </h2>
                <p className="text-lg text-gerdin-gray-600 max-w-4xl mx-auto leading-relaxed">
                  Gerdin's dedicated team of recruitment specialists is the backbone of its success. With a collective experience of over 28 years, each team member brings a wealth of industry knowledge and expertise to their recruitment assignments. Pioneer team members ensure that new members are provided with essential information and knowledge to understand the various recruitment processes with the end goal of providing clients their needs for quality manpower.
                </p>
              </AnimatedSection>
            </div>

            {/* Team Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Team Member 1 */}
              <AnimatedSection animation="fade-in-up" className="card p-6 text-center">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80"
                  alt="Team Member"
                  width={300}
                  height={300}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h4 className="text-lg font-heading font-semibold text-gerdin-gray-900 mb-2">John Doe</h4>
                <p className="text-gerdin-gray-600 text-sm mb-3">Senior Recruitment Manager</p>
                <p className="text-gerdin-gray-500 text-sm">Specialized in Asia-Pacific recruitment with 8+ years experience.</p>
              </AnimatedSection>

              {/* Team Member 2 */}
              <AnimatedSection animation="fade-in-up" className="card p-6 text-center">
                <Image
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80"
                  alt="Team Member"
                  width={300}
                  height={300}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h4 className="text-lg font-heading font-semibold text-gerdin-gray-900 mb-2">Jane Smith</h4>
                <p className="text-gerdin-gray-600 text-sm mb-3">HR Operations Director</p>
                <p className="text-gerdin-gray-500 text-sm">Expert in compliance and worker welfare with 10+ years experience.</p>
              </AnimatedSection>

              {/* Team Member 3 */}
              <AnimatedSection animation="fade-in-up" className="card p-6 text-center">
                <Image
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80"
                  alt="Team Member"
                  width={300}
                  height={300}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h4 className="text-lg font-heading font-semibold text-gerdin-gray-900 mb-2">Michael Brown</h4>
                <p className="text-gerdin-gray-600 text-sm mb-3">Screening Specialist</p>
                <p className="text-gerdin-gray-500 text-sm">Skilled in candidate assessment and skills verification processes.</p>
              </AnimatedSection>

              {/* Team Member 4 */}
              <AnimatedSection animation="fade-in-up" className="card p-6 text-center">
                <Image
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80"
                  alt="Team Member"
                  width={300}
                  height={300}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h4 className="text-lg font-heading font-semibold text-gerdin-gray-900 mb-2">Sarah Wilson</h4>
                <p className="text-gerdin-gray-600 text-sm mb-3">Client Relations Manager</p>
                <p className="text-gerdin-gray-500 text-sm">Dedicated to maintaining strong client relationships and satisfaction.</p>
              </AnimatedSection>
            </div>
          </div>
        </AnimatedSection>

        {/* CTA Section */}
        <AnimatedSection as="section" className="section-padding bg-gerdin-gray-50">
          <div className="container mx-auto text-center">
            <AnimatedSection animation="fade-in-up">
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gerdin-gray-900 mb-6">
                Ready to Start Your Global Career Journey?
              </h2>
              <p className="text-lg text-gerdin-gray-600 mb-8 max-w-2xl mx-auto">
                Join thousands of Filipino professionals who have found success through our recruitment services.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/job-openings" className="btn-primary">
                  View Job Opportunities
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Contact Our Team
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </AnimatedSection>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}