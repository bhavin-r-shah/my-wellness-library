import type { Entry } from '../shared/entry'
import { updateStoredEdits, useStoredEdits } from '../shared/editStorage'
import { getYogaPractices } from '../yoga/yogaData'
import type { Ailment } from './ailment'
import ailmentsData from './ailments.json'

const ailments: Ailment[] = ailmentsData

/** Returns built-in and user-added ailments with saved remedy edits and current yoga links. */
export function useAilments() {
  const edits = useStoredEdits()
  const practices = getYogaPractices(edits.practices)

  return [...ailments, ...edits.addedAilments].map((ailment) => ({
    ...ailment,
    homeRemedies: ailment.homeRemedies.flatMap((remedy) => {
      // A null override hides a remedy. A missing override keeps the original.
      const change = edits.remedies[ailment.id]?.[remedy.id]
      return change === null ? [] : [change ?? remedy]
    }),
    yogaPractices: ailment.yogaPractices.flatMap(({ link }) => {
      // Read the current practice name and omit links to deleted practices.
      const practice = practices.get(link.slice('/yoga/'.length))
      return practice ? [{ name: practice.name, link }] : []
    }),
  }))
}

/** Saves a remedy override by ID. A null value records a deletion. */
export function saveRemedy(ailmentId: string, remedyId: string, remedy: Entry | null) {
  updateStoredEdits((edits) => {
    edits.remedies[ailmentId] = { ...edits.remedies[ailmentId], [remedyId]: remedy }
  })
}

/** Saves a new ailment with a stable ID and returns its unique URL slug. */
export function addAilment(details: Omit<Ailment, 'id' | 'slug'>) {
  return updateStoredEdits((edits) => {
    const existingAilments = [...ailments, ...edits.addedAilments]
    const baseSlug = details.name.toLowerCase().normalize('NFKD')
      .replace(/\p{Mark}/gu, '').replace(/[^\p{Letter}\p{Number}]+/gu, '-').replace(/^-|-$/g, '') || 'ailment'
    let slug = baseSlug
    // Keep existing detail URLs unique when ailments share a name.
    for (let suffix = 2; existingAilments.some((ailment) => ailment.slug === slug); suffix++) {
      slug = `${baseSlug}-${suffix}`
    }
    edits.addedAilments.push({ ...details, id: crypto.randomUUID(), slug })
    return slug
  })
}
