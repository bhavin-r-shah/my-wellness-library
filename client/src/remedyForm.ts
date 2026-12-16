import type { Remedy } from './ailments'

export type RemedyFieldsValue = Omit<Remedy, 'id'>

export function remedyFields(remedy?: Remedy): RemedyFieldsValue {
  return {
    name: remedy?.name ?? '',
    icon: remedy?.icon ?? '',
    details: remedy?.details ?? '',
    referenceLinks: remedy?.referenceLinks ?? [],
  }
}

export function validRemedy(fields: RemedyFieldsValue) {
  return Boolean(fields.name.trim()) && fields.referenceLinks.every(({ link }) => {
    try {
      const url = new URL(link.trim())
      return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password
    } catch {
      return false
    }
  })
}

export function toRemedy(fields: RemedyFieldsValue, id: string): Remedy {
  return {
    id,
    name: fields.name.trim(),
    icon: fields.icon.trim(),
    details: fields.details.trim(),
    referenceLinks: fields.referenceLinks.map(({ name, link }) => ({ name: name.trim(), link: link.trim() })),
  }
}
