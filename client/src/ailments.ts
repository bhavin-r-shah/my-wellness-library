export type YogaPracticeLink = { name: string; link: string }
export type AilmentLink = { name: string; lnk: string }

export type Remedy = {
  id: string
  name: string
  icon?: string
  image?: { src: string; alt: string }
  summary: string
  note?: string
  source?: { name: string; url: string }
  inlineSource?: boolean
  relatedAilments?: AilmentLink[]
}

export type CatalogGuide = {
  id: string
  slug: string
  name: string
  icon?: string
  aliases: string[]
  summary: string
  remedies: Remedy[]
}

export type Ailment = CatalogGuide & {
  relatedYogaPractices?: YogaPracticeLink[]
  care?: { guidance: string; source: { name: string; url: string } }
}

export type YogaGuide = Omit<CatalogGuide, 'remedies'> & { practices: Remedy[] }
