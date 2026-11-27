import type {StructureResolver} from 'sanity/structure'
import {DocumentIcon} from '@sanity/icons/Document'
import {CogIcon} from '@sanity/icons/Cog'
import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {UserIcon} from '@sanity/icons/User'

const singletonTypes = ['siteSettings', 'homePage', 'aboutPage', 'whatToExpect']

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Website Content')
    .items([
      S.listItem()
        .title('Site Settings')
        .icon(CogIcon)
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
      S.listItem()
        .title('Home Page')
        .icon(DocumentIcon)
        .child(S.document().schemaType('homePage').documentId('homePage')),
      S.listItem()
        .title('About Us')
        .icon(UserIcon)
        .child(S.document().schemaType('aboutPage').documentId('aboutPage')),
      S.listItem()
        .title('What to Expect')
        .icon(HelpCircleIcon)
        .child(S.document().schemaType('whatToExpect').documentId('whatToExpect')),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (listItem) => !singletonTypes.includes(listItem.getId() as string),
      ),
    ])
