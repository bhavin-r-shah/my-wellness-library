import type { Entry } from './entry'

export type EntryFieldsValue = Omit<Entry, 'id'>

/** Creates form values from an existing entry or initializes an empty draft. */
export function entryFields(entry?: Entry): EntryFieldsValue {
  return {
    name: entry?.name ?? '',
    icon: entry?.icon ?? '',
    details: entry?.details ?? '',
    referenceLinks: entry?.referenceLinks ?? [],
  }
}

/** Checks that the name is present and each reference is an HTTP or HTTPS URL without credentials. */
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

/** Converts a form draft into a record by assigning its ID and trimming its fields. */
export function toEntry(fields: EntryFieldsValue, id: string): Entry {
  return {
    id,
    name: fields.name.trim(),
    icon: fields.icon.trim(),
    details: fields.details.trim(),
    referenceLinks: fields.referenceLinks.map(({ name, link }) => ({ name: name.trim(), link: link.trim() })),
  }
}
