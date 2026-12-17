import type { Ailment } from '../ailment/ailment'
import type { YogaPractice } from '../yoga/yoga'
import yogaData from '../yoga/yoga.json'
import type { Entry, PageLink } from './entry'

type PreviousRemedy = {
  id: string
  name: string
  icon?: string
  image?: { src: string }
  summary: string
  note?: string
  source?: { name: string; url: string }
  inlineSource?: boolean
  relatedAilments?: { name: string; lnk: string }[]
}

type PreviousGuide = {
  id: string
  name: string
  slug: string
  aliases: string[]
  remedies: PreviousRemedy[]
  relatedYogaPractices?: PageLink[]
}

type PreviousEdits = {
  addedAilments?: PreviousGuide[]
  addedYogaGuides?: PreviousGuide[]
  remedies?: Record<string, Record<string, PreviousRemedy | null>>
}

export const builtinYogaRoutes: Record<string, string> = {
  gas: 'remedy-yoga-gas',
  acidity: 'remedy-yoga-acidity',
}

/** Converts an older remedy into the current details, icon, and reference link fields. */
function convertRemedy(remedy: PreviousRemedy): Entry {
  const { id, name, icon, image, summary, note, source, inlineSource } = remedy
  // Legacy descriptions for inline sources were sometimes just the lead-in “Watch”.
  const description = inlineSource && source && /^(Watch|For the .+, watch)$/.test(summary) ? '' : summary
  return {
    id, name, icon: icon ?? image?.src ?? '',
    details: [description, note].filter(Boolean).join('\n\n'),
    referenceLinks: source ? [{ name: source.name, link: source.url }] : [],
  }
}

/** Converts an older yoga entry and carries over or restores its ailment links. */
function convertPractice(practice: PreviousRemedy, fallback?: YogaPractice): YogaPractice {
  return {
    ...convertRemedy(practice),
    relatedAilments: practice.relatedAilments?.map(({ name, lnk }) => ({ name, link: lnk }))
      ?? fallback?.relatedAilments ?? [],
  }
}

/** Converts earlier browser edits and retains routes for old yoga links. */
export function migrateStoredEdits(legacy: PreviousEdits) {
  const previousRemedies = legacy.remedies ?? {}
  const yogaRoutes = { ...builtinYogaRoutes }
  const practices: Record<string, YogaPractice | null> = {}
  const seedById = new Map(yogaData.map((practice) => [practice.id, practice]))

  for (const [slug, id] of Object.entries(builtinYogaRoutes)) {
    const directEdit = previousRemedies[`yoga-${slug}`]?.[id]
    const linkedEdit = Object.entries(previousRemedies)
      .find(([owner, changes]) => owner.startsWith('ailment-') && changes[id])?.[1][id]
    // Prefer edits made on the yoga page, including explicit deletions.
    const previous = directEdit === undefined ? linkedEdit : directEdit
    if (previous !== undefined) practices[id] = previous && convertPractice(previous, seedById.get(id))
  }

  for (const guide of legacy.addedYogaGuides ?? []) {
    for (const practice of guide.remedies) {
      const previous = previousRemedies[guide.id]?.[practice.id]
      if (previous === null) continue
      practices[practice.id] = convertPractice(previous ?? practice)
      // An old guide URL without a fragment opens its first surviving practice.
      yogaRoutes[guide.slug] ??= practice.id
    }
  }

  const addedAilments: Ailment[] = (legacy.addedAilments ?? []).map((guide) => ({
    id: guide.id,
    name: guide.name,
    slug: guide.slug,
    otherCommonNames: guide.aliases,
    homeRemedies: guide.remedies.map(convertRemedy),
    yogaPractices: (guide.relatedYogaPractices ?? []).map(({ name, link }) => {
      // Older links used a guide slug and an optional practice ID fragment.
      const [path, practiceId] = link.split('#')
      const id = practiceId || yogaRoutes[path.slice('/yoga/'.length)]
      return { name, link: id ? `/yoga/${id}` : link }
    }),
  }))

  const yogaGuideIds = new Set([
    ...Object.keys(builtinYogaRoutes).map((slug) => `yoga-${slug}`),
    ...(legacy.addedYogaGuides ?? []).map((guide) => guide.id),
  ])
  const remedies = Object.fromEntries(Object.entries(previousRemedies)
    .filter(([guideId]) => !yogaGuideIds.has(guideId))
    .map(([guideId, changes]) => [guideId, Object.fromEntries(Object.entries(changes)
      .filter(([id]) => !seedById.has(id))
      .map(([id, value]) => [id, value && convertRemedy(value)]))]))

  return { addedAilments, remedies, practices, yogaRoutes }
}
