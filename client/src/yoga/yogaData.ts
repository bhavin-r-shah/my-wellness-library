import { updateStoredEdits, useStoredEdits } from '../shared/editStorage'
import type { YogaPractice } from './yoga'
import yogaData from './yoga.json'

const yogaSeed: YogaPractice[] = yogaData

export function getYogaPractices(changes: Record<string, YogaPractice | null>) {
  const practices = new Map(yogaSeed.map((practice) => [practice.id, practice]))
  for (const [id, practice] of Object.entries(changes)) {
    if (practice) practices.set(id, practice)
    else practices.delete(id)
  }
  return practices
}

export function useYogaPractices() {
  return [...getYogaPractices(useStoredEdits().practices).values()]
}

export function useYogaPractice(id: string | undefined, hash: string) {
  const edits = useStoredEdits()
  if (!id) return undefined
  const practices = getYogaPractices(edits.practices)
  return practices.get(id) ?? practices.get(hash.slice(1)) ?? practices.get(edits.yogaRoutes[id])
}

export function savePractice(id: string, practice: YogaPractice | null) {
  updateStoredEdits((edits) => {
    edits.practices[id] = practice
  })
}
