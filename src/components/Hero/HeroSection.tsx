'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface HeroContent {
  headline: string
  subheadline: string
  ctaText: string
  ctaLink: string
}

interface HeroSectionProps {
  heroContents?: HeroContent[]
  videoSrc?: string
}

const defaultHeroContents: HeroContent[] = [
  {
    headline: 'Manpower Solutions',
    subheadline: 'Placing Filipino Manpower in Countries across Asia, Africa, and Europe. We Source, Screen, and Select.',
    ctaText: 'Job Openings',
    ctaLink: '/job-openings'
  },
  {
    headline: 'Professional Recruitment Services',
    subheadline: 'Years of Excellence in Connecting Filipino Talent with Global Opportunities.',
    ctaText: 'Apply Now',
    ctaLink: '/job-openings'
  },
  {
    headline: 'Your Bridge to Global Careers',
    subheadline: 'Empowering Filipino Workers Through Honest Service, Guided by Truth, Integrity, and Faith. Building Secure Futures One Job at a Time.',
    ctaText: 'View Opportunities',
    ctaLink: '/job-openings'
  }
]

export default function HeroSection({
  heroContents = defaultHeroContents,
  videoSrc = '/assets/videos/hero-video.mp4'
}: HeroSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (heroContents.length <= 1) return

    // Start rotation after 3 seconds
    const startTimer = setTimeout(() => {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % heroContents.length)
      }, 5000) // Change every 5 seconds

      return () => clearInterval(interval)
    }, 3000)

    return () => clearTimeout(startTimer)
  }, [heroContents.length])

  return (
    <>
      {/* Video Background */}
      <video autoPlay muted loop className="absolute inset-0 w-full h-full object-cover">
        <source src={videoSrc} type="video/mp4" />
        {/* Fallback for browsers that don't support video */}
        <div className="absolute inset-0 bg-gradient-to-br from-gerdin-green-600 to-gerdin-green-800"></div>
      </video>

      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black bg-opacity-70"></div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto text-center text-white px-4">
        <div className="relative">
          {heroContents.map((content, index) => (
            <div
              key={index}
              className={`hero-content ${index === currentIndex ? 'active' : ''}`}
              style={{
                position: index === currentIndex ? 'relative' : 'absolute',
                top: index === currentIndex ? 'auto' : 0,
                left: index === currentIndex ? 'auto' : 0,
                width: '100%'
              }}
            >
              <h1 className="text-4xl lg:text-6xl font-heading font-bold mb-6 text-gerdin-green-400">
                {content.headline}
              </h1>
              <p
                className="text-xl lg:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed"
                dangerouslySetInnerHTML={{ __html: content.subheadline }}
              />
              <Link href={content.ctaLink} className="btn-primary text-lg px-8 py-3">
                {content.ctaText}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}