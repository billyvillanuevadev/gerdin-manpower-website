'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface NavItem {
  label: string
  href: string
}

interface MobileDrawerProps {
  navItems: NavItem[]
  buttonClasses: string
  pathname: string
}

export default function MobileDrawer({ navItems, buttonClasses, pathname }: MobileDrawerProps) {
  const [isOpen, setIsOpen] = useState(false)

  const openDrawer = () => {
    setIsOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const closeDrawer = () => {
    setIsOpen(false)
    document.body.style.overflow = ''
  }

  // Close drawer on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        closeDrawer()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen])

  // Close drawer when pathname changes
  useEffect(() => {
    closeDrawer()
  }, [pathname])

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden">
        <button
          onClick={openDrawer}
          className={`focus:outline-none transition-colors duration-300 ${buttonClasses}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <div
        className={`lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeDrawer}
      />

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Close Button */}
          <div className="flex justify-end p-4">
            <button
              onClick={closeDrawer}
              className="text-gerdin-gray-500 hover:text-gerdin-gray-700 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Drawer Navigation */}
          <nav className="flex-1 py-6">
            <div className="space-y-1 px-4">
              {navItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block py-3 px-4 rounded-lg transition-colors uppercase ${
                      isActive
                        ? 'text-gerdin-dark-green font-semibold bg-gerdin-green-50'
                        : 'text-gerdin-gray-700 hover:text-gerdin-dark-green hover:bg-gerdin-green-50'
                    }`}
                    onClick={closeDrawer}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </div>
          </nav>
        </div>
      </div>
    </>
  )
}