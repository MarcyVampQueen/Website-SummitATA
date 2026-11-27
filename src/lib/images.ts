import {sanityClient} from 'sanity:client'
import {createImageUrlBuilder} from '@sanity/image-url'

const imageBuilder = createImageUrlBuilder(sanityClient)
type ImageSource = Parameters<typeof imageBuilder.image>[0]

export function imageUrl(source: ImageSource | undefined, width = 1200, height?: number) {
  if (!source) return undefined
  const builder = imageBuilder.image(source).width(width).auto('format')
  return (height ? builder.height(height).fit('crop') : builder).url()
}
