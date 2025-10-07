import Link from 'next/link'
import Image from 'next/image'

interface ContactInfo {
  phone: string
  fax: string
  email: string
  address: string
}

interface SocialLink {
  platform: string
  url: string
  icon: React.ReactNode
}

interface FooterProps {
  companyName?: string
  logo?: string
  description?: string
  contactInfo?: ContactInfo
  socialLinks?: SocialLink[]
}

const defaultContactInfo: ContactInfo = {
  phone: '+63 02-2560521',
  fax: '2560523 / 2560528',
  email: 'gerdinmanpower@yahoo.com',
  address: '6th Floor De Leon Center Building, 1151 M.H Del Pilar Street Corner, Nuestra Sra. De Guia Street, Ermita, Manila, Philippines'
}

const defaultSocialLinks: SocialLink[] = [
  {
    platform: 'Facebook',
    url: 'https://www.facebook.com/GERDINTERNATIONALMANPOWERINC/',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M20 10C20 4.477 15.523 0 10 0S0 4.477 0 10c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V10h2.54V7.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V10h2.773l-.443 2.89h-2.33v6.988C16.343 19.128 20 14.991 20 10z" clipRule="evenodd" />
      </svg>
    )
  },
  {
    platform: 'LinkedIn',
    url: 'https://ph.linkedin.com/company/gerdin-international-manpower-inc',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd" />
      </svg>
    )
  },
  {
    platform: 'Twitter',
    url: '#',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84" />
      </svg>
    )
  }
]

export default function Footer({
  companyName = 'Gerdin Manpower Inc.',
  logo = '/assets/images/logo.jpg',
  description = 'Your trusted partner in recruitment and manpower solutions.',
  contactInfo = defaultContactInfo,
  socialLinks = defaultSocialLinks
}: FooterProps) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gerdin-green-50 text-gerdin-gray-800 section-padding">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Image src={logo} alt="Gerdin Logo" width={32} height={32} className="h-8 w-auto" />
              <span className="text-lg font-heading font-semibold">{companyName}</span>
            </div>
            <p className="text-gerdin-gray-600 mb-4">{description}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-4 text-gerdin-gray-900">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gerdin-gray-600 hover:text-gerdin-green-600 transition-colors">Who We Are</Link></li>
              <li><Link href="/why-choose-us" className="text-gerdin-gray-600 hover:text-gerdin-green-600 transition-colors">Why Choose Us?</Link></li>
              <li><Link href="/who-we-serve" className="text-gerdin-gray-600 hover:text-gerdin-green-600 transition-colors">Who We Serve</Link></li>
              <li><Link href="/job-openings" className="text-gerdin-gray-600 hover:text-gerdin-green-600 transition-colors">Job Openings</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-4 text-gerdin-gray-900">Contact Info</h3>
            <div className="space-y-3 text-gerdin-gray-600">
              <div className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-gerdin-dark-green mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <div>
                  <p><a href={`tel:${contactInfo.phone}`} className="hover:text-gerdin-dark-green transition-colors">{contactInfo.phone}</a></p>
                  <p className="text-sm text-gerdin-gray-500">Fax: {contactInfo.fax}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-gerdin-dark-green mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <p><a href={`mailto:${contactInfo.email}`} className="hover:text-gerdin-dark-green transition-colors">{contactInfo.email}</a></p>
              </div>
            </div>
          </div>

          {/* Our Office */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-4 text-gerdin-gray-900">Our Office</h3>
            <div className="flex items-start space-x-3">
              <svg className="w-5 h-5 text-gerdin-dark-green mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <p className="leading-relaxed text-gerdin-gray-600">{contactInfo.address}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gerdin-dark-green mt-12 pt-8 text-center">
          <p className="text-gerdin-gray-600">
            &copy; {currentYear} {companyName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}