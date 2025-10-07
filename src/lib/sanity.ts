import { client } from '../../sanity/lib/client'

// Hero Content Queries
export async function getHeroContents() {
  return client.fetch(`
    *[_type == "heroContent" && isActive == true] | order(order asc) {
      _id,
      headline,
      subheadline,
      ctaText,
      ctaLink,
      order
    }
  `)
}

// Page Queries
export async function getPageBySlug(slug: string) {
  return client.fetch(`
    *[_type == "page" && slug.current == $slug && isPublished == true][0] {
      _id,
      title,
      slug,
      metaDescription,
      bannerImage,
      bannerTitle,
      bannerSubtitle,
      content,
      sections
    }
  `, { slug })
}

export async function getAllPages() {
  return client.fetch(`
    *[_type == "page" && isPublished == true] | order(_createdAt desc) {
      _id,
      title,
      slug,
      metaDescription,
      bannerTitle
    }
  `)
}

// Job Opening Queries
export async function getActiveJobOpenings() {
  return client.fetch(`
    *[_type == "jobOpening" && isActive == true] | order(featured desc, postedDate desc) {
      _id,
      title,
      company,
      location,
      category,
      description,
      requirements,
      benefits,
      salary,
      employmentType,
      postedDate,
      featured
    }
  `)
}

export async function getJobOpeningById(id: string) {
  return client.fetch(`
    *[_type == "jobOpening" && _id == $id && isActive == true][0] {
      _id,
      title,
      company,
      location,
      category,
      description,
      requirements,
      benefits,
      salary,
      employmentType,
      postedDate,
      expiryDate
    }
  `, { id })
}

export async function getFeaturedJobOpenings() {
  return client.fetch(`
    *[_type == "jobOpening" && isActive == true && featured == true] | order(postedDate desc) {
      _id,
      title,
      company,
      location,
      category,
      description,
      postedDate
    }
  `)
}

// Company Info Queries
export async function getCompanyInfo() {
  return client.fetch(`
    *[_type == "companyInfo"][0] {
      _id,
      companyName,
      tagline,
      description,
      logo,
      address,
      phone,
      fax,
      email,
      businessHours,
      mapEmbedUrl,
      mapCoordinates
    }
  `)
}

// Social Media Queries
export async function getSocialMediaLinks() {
  return client.fetch(`
    *[_type == "socialMedia" && isActive == true] | order(order asc) {
      _id,
      platform,
      url,
      order
    }
  `)
}

// Navigation Queries
export async function getMainNavigation() {
  return client.fetch(`
    *[_type == "navigation" && isMainNavigation == true][0] {
      _id,
      title,
      menuItems[] {
        label,
        href,
        order,
        isActive
      }
    }
  `)
}

export async function getAllNavigations() {
  return client.fetch(`
    *[_type == "navigation"] | order(isMainNavigation desc) {
      _id,
      title,
      isMainNavigation,
      menuItems[] {
        label,
        href,
        order,
        isActive
      }
    }
  `)
}