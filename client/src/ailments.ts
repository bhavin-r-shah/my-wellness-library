export type CatalogLink = { name: string; link: string }

export type Remedy = {
  id: string
  name: string
  icon: string
  details: string
  referenceLinks: CatalogLink[]
}

export type YogaPractice = Remedy & {
  relatedAilments: CatalogLink[]
}

export type Ailment = {
  id: string
  name: string
  slug: string
  otherCommonNames: string[]
  homeRemedies: Remedy[]
  yogaPractices: CatalogLink[]
}
