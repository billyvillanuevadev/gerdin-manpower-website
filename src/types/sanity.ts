export interface HeroContent {
  _id: string
  headline: string
  subheadline: string
  ctaText: string
  ctaLink: string
  order: number
}

export interface Page {
  _id: string
  title: string
  slug: {
    current: string
  }
  metaDescription?: string
  bannerImage?: any
  bannerTitle: string
  bannerSubtitle?: string
  content?: any[]
  sections?: PageSection[]
}

export interface PageSection {
  _type: string
  title?: string
  content?: string
  image?: any
  imagePosition?: 'left' | 'right'
  advantages?: Advantage[]
}

export interface Advantage {
  title: string
  description: string
  image?: any
}

export interface JobOpening {
  _id: string
  title: string
  company: string
  location: string
  category: JobCategory
  description: string
  requirements?: string[]
  benefits?: string[]
  salary?: string
  employmentType: EmploymentType
  postedDate: string
  expiryDate?: string
  featured?: boolean
}

export type JobCategory =
  | 'electronics'
  | 'construction'
  | 'technology'
  | 'healthcare'
  | 'finance'
  | 'manufacturing'
  | 'domestic'
  | 'hospitality'
  | 'technical'

export type EmploymentType =
  | 'fulltime'
  | 'parttime'
  | 'contract'
  | 'temporary'

export interface CompanyInfo {
  _id: string
  companyName: string
  tagline?: string
  description?: string
  logo?: any
  address: string
  phone: string
  fax?: string
  email: string
  businessHours?: {
    weekdays?: string
    saturday?: string
    sunday?: string
  }
  mapEmbedUrl?: string
  mapCoordinates?: {
    lat: number
    lng: number
  }
}

export interface SocialMedia {
  _id: string
  platform: SocialPlatform
  url: string
  order: number
}

export type SocialPlatform =
  | 'facebook'
  | 'linkedin'
  | 'twitter'
  | 'instagram'
  | 'youtube'

export interface Navigation {
  _id: string
  title: string
  isMainNavigation: boolean
  menuItems: MenuItem[]
}

export interface MenuItem {
  label: string
  href: string
  order: number
  isActive: boolean
}

// Utility types for API responses
export type ApiResponse<T> = {
  data: T
  error?: string
}

export type PaginatedResponse<T> = {
  data: T[]
  total: number
  page: number
  limit: number
  hasMore: boolean
}