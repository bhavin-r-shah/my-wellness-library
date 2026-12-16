import type { AilmentLink, Remedy } from './ailments'

export type RemedyFieldsValue = {
  title: string
  icon: string
  steps: string
  referenceLink: string
  relatedAilments?: AilmentLink[]
}

export function remedyFields(remedy?: Remedy): RemedyFieldsValue {
  return {
    title: remedy?.name ?? '',
    icon: remedy?.icon ?? remedy?.image?.src ?? '',
    steps: [remedy?.summary, remedy?.note].filter(Boolean).join('\n\n'),
    referenceLink: remedy?.source?.url ?? '',
    relatedAilments: remedy?.relatedAilments,
  }
}

export function validReference(value: string) {
  if (!value.trim()) return true
  try {
    const url = new URL(value.trim())
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password
  } catch {
    return false
  }
}

export function toRemedy(fields: RemedyFieldsValue, id: string, original?: Remedy): Remedy {
  const originalFields = remedyFields(original)
  const icon = fields.icon.trim()
  const steps = fields.steps.trim()
  const referenceLink = fields.referenceLink.trim()

  return {
    id,
    name: fields.title.trim(),
    icon: original?.image?.src === icon ? undefined : icon || undefined,
    image: original?.image?.src === icon ? original?.image : undefined,
    summary: original && steps === originalFields.steps ? original.summary : steps,
    note: steps === originalFields.steps ? original?.note : undefined,
    inlineSource: original?.inlineSource,
    relatedAilments: fields.relatedAilments,
    source: referenceLink ? {
      url: referenceLink,
      name: referenceLink === originalFields.referenceLink ? original?.source?.name ?? 'View reference' : original?.inlineSource ? 'the reference' : 'View reference',
    } : undefined,
  }
}
