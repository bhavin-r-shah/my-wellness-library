import type { Entry, PageLink } from '../shared/entry'

export type YogaPractice = Entry & {
  relatedAilments: PageLink[]
}
