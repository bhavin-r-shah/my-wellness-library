import type { Entry } from './entry'

export type EntryFieldsValue = Omit<Entry, 'id'>

export function entryFields(entry?: Entry): EntryFieldsValue {
  return {
    name: entry?.name ?? '',
    icon: entry?.icon ?? '',
    details: entry?.details ?? '',
    referenceLinks: entry?.referenceLinks ?? [],
  }
}

export function validEntry(fields: EntryFieldsValue) {
  return Boolean(fields.name.trim()) && fields.referenceLinks.every(({ link }) => {
    try {
      const url = new URL(link.trim())
      return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password
    } catch {
      return false
    }
  })
}

export function toEntry(fields: EntryFieldsValue, id: string): Entry {
  return {
    id,
    name: fields.name.trim(),
    icon: fields.icon.trim(),
    details: fields.details.trim(),
    referenceLinks: fields.referenceLinks.map(({ name, link }) => ({ name: name.trim(), link: link.trim() })),
  }
}
