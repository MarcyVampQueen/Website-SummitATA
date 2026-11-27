export interface SanityImage {
  asset: {_ref: string; _type: 'reference'}
  alt?: string
}

export interface Program {
  name: string
  slug: {current: string}
  ageRange?: string
  summary: string
  details?: string
  benefits?: string[]
  image?: SanityImage
  trialUrl?: string
  trialLabel?: string
  sortOrder?: number
}

export interface SiteSettings {
  schoolName?: string
  phone?: string
  address?: string
  trialUrl?: string
  trialLabel?: string
  googleMapsUrl?: string
  googleMapEmbedUrl?: string
  googleReviewsUrl?: string
  googleRating?: number
  googleReviewCount?: number
  googleRatingCheckedAt?: string
  logo?: SanityImage
  socialLinks?: Array<{platform: string; url: string}>
}

export interface HomePageContent {
  title?: string
  description?: string
  heroHeading?: string
  heroText?: string
  heroVideoUrl?: string
  heroImage?: SanityImage
  aboutHeading?: string
  aboutText?: string
}

export interface AboutPageContent {
  title?: string
  intro?: string
  instructorName?: string
  instructorTitle?: string
  instructorRank?: string
  instructorBio?: string
  instructorImage?: SanityImage
  requirementsHeading?: string
  requirementsText?: string
  ataHeading?: string
  ataText?: string
  ataUrl?: string
  facilityHeading?: string
  facilityText?: string
  facilityImage?: SanityImage
}

export interface Testimonial {
  quote: string
  author: string
  relationship?: string
  source: 'google' | 'parent'
  rating?: number
  reviewDate?: string
  sourceUrl?: string
  featured?: boolean
  sortOrder?: number
}

export interface WhatToExpectContent {
  title?: string
  intro?: string
  steps?: Array<{_key: string; title: string; body: string}>
  closingHeading?: string
  closingText?: string
}
