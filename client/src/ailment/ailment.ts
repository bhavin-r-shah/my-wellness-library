import type { Entry, PageLink } from '../shared/entry'

export type Ailment = {
  id: string
  name: string
  slug: string
  otherCommonNames: string[]
  homeRemedies: Entry[]
  yogaPractices: PageLink[]
}
