import Image from 'next/image'
import Navbar from '@/components/Navigation/Navbar'
import AnimatedSection from '@/components/Common/AnimatedSection'
import Footer from '@/components/Layout/Footer'

export const metadata = {
  title: 'Why Choose Us? - Gerdin Manpower Inc.',
  description: 'Discover why Gerdin Manpower Inc. is the right choice for your recruitment and manpower needs.',
}

export default function WhyChooseUsPage() {
  return (
    <div className="bg-white">
      {/* Navigation */}
      <Navbar />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[360px] lg:h-[360px] flex items-center justify-center text-white overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{backgroundImage: "url('https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80')"}}></div>

          {/* Dark overlay for better text readability */}
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>

          {/* Hero Content */}
          <div className="relative z-10 container mx-auto text-center px-4">
            <AnimatedSection animation="fade-in-up">
              <h1 className="text-4xl lg:text-6xl font-heading font-bold mb-6">
                Why Choose Us?
              </h1>
              <p className="text-xl lg:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
                Discover what sets Gerdin Manpower Inc. apart in the recruitment industry.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Split Section 1 - Experience */}
        <AnimatedSection as="section" className="split-section">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <AnimatedSection animation="fade-in-left">
                <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gerdin-dark-green mb-6 uppercase">
                  Why Choose Us?
                </h2>
                <div className="prose prose-lg max-w-none">
                  <p className="text-gerdin-gray-600 text-lg leading-relaxed">
                    With 28 years of experience, Gerdin Inc. is a trusted and fully registered company, complying with all relevant government regulations.
                  </p>
                </div>
              </AnimatedSection>
              {/* Image */}
              <AnimatedSection animation="fade-in-right">
                <div className="aspect-w-16 aspect-h-12 rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                    alt="Gerdin Experience"
                    width={1000}
                    height={600}
                    className="w-full h-80 object-cover"
                  />
                </div>
              </AnimatedSection>
            </div>
          </div>
        </AnimatedSection>

        {/* Split Section 2 - Top Agency */}
        <AnimatedSection as="section" className="split-section">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <AnimatedSection animation="fade-in-left" className="order-2 lg:order-1">
                <div className="aspect-w-16 aspect-h-12 rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                    alt="Top Agency Recognition"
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
                    Gerdin Inc. is ranked among the top 50 agencies for deploying skilled workers, according to data from the Department of Migrant Workers (DMW).
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </AnimatedSection>

        {/* Our Competitive Advantages */}
        <AnimatedSection as="section" className="tiles-grid">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <AnimatedSection animation="fade-in-up">
                <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gerdin-dark-green mb-6 uppercase">
                  Our Competitive Advantages
                </h2>
              </AnimatedSection>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Advantage 1 */}
              <AnimatedSection animation="fade-in-up" className="card p-8 text-center">
                <div className="mb-6">
                  <Image
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80"
                    alt="Leading Agency for Turkey"
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <h3 className="text-xl font-heading font-semibold text-gerdin-gray-900 mb-4">Leading Agency for Turkey</h3>
                <p className="text-gerdin-gray-600">
                  As the #1 agency for placing household and hotel workers in Turkiye, we lead the industry in this field.
                </p>
              </AnimatedSection>

              {/* Advantage 2 */}
              <AnimatedSection animation="fade-in-up" className="card p-8 text-center">
                <div className="mb-6">
                  <Image
                    src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80"
                    alt="Skilled Construction Workers"
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <h3 className="text-xl font-heading font-semibold text-gerdin-gray-900 mb-4">Skilled Construction Workers to Africa & Hungary</h3>
                <p className="text-gerdin-gray-600">
                  We are also recognized as a top provider of skilled construction workers for both Africa and Hungary.
                </p>
              </AnimatedSection>

              {/* Advantage 3 */}
              <AnimatedSection animation="fade-in-up" className="card p-8 text-center">
                <div className="mb-6">
                  <Image
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80"
                    alt="Top 10 Agency for Taiwan"
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <h3 className="text-xl font-heading font-semibold text-gerdin-gray-900 mb-4">Top 10 Agency for Taiwan</h3>
                <p className="text-gerdin-gray-600">
                  We are proud to be ranked among the top 10 agencies deploying workers to Taiwan.
                </p>
              </AnimatedSection>
            </div>
          </div>
        </AnimatedSection>

        {/* CTA Section */}
        <section className="section-padding bg-gerdin-gray-50">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gerdin-gray-900 mb-6">
              Ready to Experience the Difference?
            </h2>
            <p className="text-lg text-gerdin-gray-600 mb-8 max-w-2xl mx-auto">
              Let us help you find your next career opportunity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/job-openings" className="btn-secondary">View Opportunities</a>
              <a href="/contact" className="btn-primary">Contact Us</a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}