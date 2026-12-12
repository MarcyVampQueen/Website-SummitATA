import {defineLocations, type PresentationPluginOptions} from 'sanity/presentation'

export const resolve: PresentationPluginOptions['resolve'] = {
  locations: {
    homePage: defineLocations({select: {title: 'title'}, resolve: (doc) => ({locations: [{title: doc?.title || 'Home', href: '/'}]})}),
    aboutPage: defineLocations({select: {title: 'title'}, resolve: (doc) => ({locations: [{title: doc?.title || 'About', href: '/about'}]})}),
    whatToExpect: defineLocations({select: {title: 'title'}, resolve: (doc) => ({locations: [{title: doc?.title || 'What to Expect', href: '/what-to-expect'}]})}),
    siteSettings: defineLocations({select: {title: 'schoolName'}, resolve: (doc) => ({locations: [{title: doc?.title || 'Site settings', href: '/'}]})}),
    testimonial: defineLocations({select: {title: 'author'}, resolve: (doc) => ({locations: [{title: doc?.title || 'Testimonials', href: '/testimonials'}, {title: 'Home', href: '/'}]})}),
    program: defineLocations({
      select: {title: 'name', slug: 'slug.current'},
      resolve: (doc) => ({
        locations: [
          ...(doc?.slug ? [{title: doc.title || 'Program', href: `/programs/${encodeURIComponent(doc.slug)}`}] : []),
          {title: 'Programs', href: '/programs'},
        ],
      }),
    }),
  },
}