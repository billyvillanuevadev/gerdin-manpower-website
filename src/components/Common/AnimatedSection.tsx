'use client'

import { ReactNode } from 'react'
import useScrollAnimation from '@/hooks/useScrollAnimation'

interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  animation?: 'fade-in-section' | 'fade-in-up' | 'fade-in-left' | 'fade-in-right'
  as?: keyof JSX.IntrinsicElements
}

export default function AnimatedSection({
  children,
  className = '',
  animation = 'fade-in-section',
  as: Component = 'div'
}: AnimatedSectionProps) {
  const ref = useScrollAnimation()

  return (
    <Component
      ref={ref}
      className={`${animation} ${className}`}
    >
      {children}
    </Component>
  )
}