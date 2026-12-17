export type PageLink = { name: string; link: string }

export type Entry = {
  id: string
  name: string
  icon: string
  details: string
  referenceLinks: PageLink[]
}
