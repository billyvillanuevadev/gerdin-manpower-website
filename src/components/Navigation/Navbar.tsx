'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import MobileDrawer from './MobileDrawer'

interface NavItem {
  label: string
  href: string
  isActive?: boolean
}

interface NavbarProps {
  logo?: string
  companyName?: string
  tagline?: string
  navItems?: NavItem[]
  isHomepage?: boolean
}

const defaultNavItems: NavItem[] = [
  { label: 'Who We Are', href: '/' },
  { label: 'Why Choose Us?', href: '/why-choose-us' },
  { label: 'Who We Serve and Place', href: '/who-we-serve' },
  { label: 'Job Openings', href: '/job-openings' },
  { label: 'Contact Us', href: '/contact' },
]

export default function Navbar({
  logo = '/assets/images/logo.jpg',
  companyName = 'Gerdin Manpower Inc.',
  tagline = 'Manpower Solutions',
  navItems = defaultNavItems,
  isHomepage = false
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    if (!isHomepage) return

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isHomepage])

  const getNavClasses = () => {
    if (!isHomepage) {
      return 'bg-white shadow-lg'
    }
    return isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
  }

  const getTextClasses = () => {
    if (!isHomepage) {
      return 'text-gerdin-gray-900'
    }
    return isScrolled ? 'text-gerdin-gray-900' : 'text-white'
  }

  const getTaglineClasses = () => {
    if (!isHomepage) {
      return 'text-gerdin-gray-600'
    }
    return isScrolled ? 'text-gerdin-gray-600' : 'text-white'
  }

  const getNavLinkClasses = (href: string) => {
    const isActive = pathname === href

    if (!isHomepage) {
      return isActive
        ? 'nav-link-active-scrolled uppercase'
        : 'nav-link-scrolled uppercase'
    }

    if (isScrolled) {
      return isActive
        ? 'nav-link-active-scrolled uppercase'
        : 'nav-link-scrolled uppercase'
    }

    return isActive ? 'nav-link-active uppercase' : 'nav-link uppercase'
  }

  const getMobileButtonClasses = () => {
    if (!isHomepage) {
      return 'text-gerdin-gray-700 hover:text-gerdin-dark-green'
    }
    return isScrolled
      ? 'text-gerdin-gray-700 hover:text-gerdin-dark-green'
      : 'text-white hover:text-gerdin-green-200'
  }

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${getNavClasses()}`}>
        <div className="container mx-auto">
          <div className="flex justify-between items-center py-2">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 lg:space-x-4 hover:opacity-80 transition-opacity duration-300">
              <Image
                src={logo}
                alt={`${companyName} Logo`}
                width={64}
                height={64}
                className="h-10 w-10 lg:h-16 lg:w-16"
              />
              <div>
                <h1 className={`text-sm lg:text-lg font-heading font-semibold transition-colors duration-300 ${getTextClasses()}`}>
                  {companyName}
                </h1>
                <p className={`hidden lg:block text-xs transition-colors duration-300 ${getTaglineClasses()}`}>
                  {tagline}
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`transition-colors duration-300 ${getNavLinkClasses(item.href)}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <MobileDrawer
              navItems={navItems}
              buttonClasses={getMobileButtonClasses()}
              pathname={pathname}
            />
          </div>
        </div>
      </nav>
    </>
  )
}