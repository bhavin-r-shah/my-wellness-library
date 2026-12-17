import { updateStoredEdits, useStoredEdits } from '../shared/editStorage'
import type { YogaPractice } from './yoga'
import yogaData from './yoga.json'

const yogaSeed: YogaPractice[] = yogaData

/** Indexes the built-in practices and applies saved additions, edits, and deletions. */
export function getYogaPractices(changes: Record<string, YogaPractice | null>) {
  const practices = new Map(yogaSeed.map((practice) => [practice.id, practice]))
  for (const [id, practice] of Object.entries(changes)) {
    if (practice) practices.set(id, practice)
    else practices.delete(id)
  }
  return practices
}

/** Returns the current list of yoga practices and reacts to saved edits. */
export function useYogaPractices() {
  return [...getYogaPractices(useStoredEdits().practices).values()]
}

/** Looks up a practice by its ID with support for older URL fragments and slugs. */
export function useYogaPractice(id: string | undefined, hash: string) {
  const edits = useStoredEdits()
  if (!id) return undefined
  const practices = getYogaPractices(edits.practices)
  return practices.get(id) ?? practices.get(hash.slice(1)) ?? practices.get(edits.yogaRoutes[id])
}

/** Saves a yoga practice by ID. A null value records a deletion. */
export function savePractice(id: string, practice: YogaPractice | null) {
  updateStoredEdits((edits) => {
    edits.practices[id] = practice
  })
}
