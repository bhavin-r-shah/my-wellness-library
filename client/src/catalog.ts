import { useSyncExternalStore } from 'react'
import ailmentsData from './ailments.json'
import yogaData from './yoga.json'
import type { Ailment, Remedy, YogaPractice } from './ailments'
import { builtinYogaRoutes, migrateCatalog } from './catalogMigration'

const ailments: Ailment[] = ailmentsData
const yogaSeed: YogaPractice[] = yogaData
const storageKey = 'wellness-library.catalog.v2'
const previousKey = 'wellness-library.catalog.v1'
const catalogChanged = 'wellness-catalog-changed'

type CatalogEdits = {
  addedAilments: Ailment[]
  remedies: Record<string, Record<string, Remedy | null>>
  practices: Record<string, YogaPractice | null>
  yogaRoutes: Record<string, string>
}

function storedValue(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

const snapshot = () => storedValue(storageKey) ?? storedValue(previousKey)

function readEdits(stored: string | null): CatalogEdits {
  if (stored) {
    try {
      const data = JSON.parse(stored)
      if (data && ('addedAilments' in data || 'remedies' in data || 'addedYogaGuides' in data)) {
        return data.practices ? data : migrateCatalog(data, yogaSeed)
      }
    } catch {
      // An unreadable snapshot falls back to the built-in catalog.
    }
  }
  return { addedAilments: [], remedies: {}, practices: {}, yogaRoutes: builtinYogaRoutes }
}

function subscribe(listener: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === previousKey || event.key === null) listener()
  }

  window.addEventListener('storage', onStorage)
  window.addEventListener(catalogChanged, listener)
  return () => {
    window.removeEventListener('storage', onStorage)
    window.removeEventListener(catalogChanged, listener)
  }
}

function saveEdits(edits: CatalogEdits) {
  localStorage.setItem(storageKey, JSON.stringify(edits))
  window.dispatchEvent(new Event(catalogChanged))
}

function useEdits() {
  return readEdits(useSyncExternalStore(subscribe, snapshot))
}

function practicesFrom(edits: CatalogEdits) {
  const practices = new Map(yogaSeed.map((practice) => [practice.id, practice]))
  for (const [id, practice] of Object.entries(edits.practices)) {
    if (practice) practices.set(id, practice)
    else practices.delete(id)
  }
  return practices
}

export function useCatalog() {
  const edits = useEdits()
  const practices = practicesFrom(edits)

  return [...ailments, ...edits.addedAilments].map((ailment) => ({
    ...ailment,
    homeRemedies: ailment.homeRemedies.flatMap((remedy) => {
      const change = edits.remedies[ailment.id]?.[remedy.id]
      return change === null ? [] : [change ?? remedy]
    }),
    yogaPractices: ailment.yogaPractices.flatMap(({ link }) => {
      const practice = practices.get(link.slice('/yoga/'.length))
      return practice ? [{ name: practice.name, link }] : []
    }),
  }))
}

export function useYogaCatalog() {
  return [...practicesFrom(useEdits()).values()]
}

export function useYogaPractice(id: string | undefined, hash: string) {
  const edits = useEdits()
  if (!id) return undefined
  const practices = practicesFrom(edits)
  return practices.get(id) ?? practices.get(hash.slice(1)) ?? practices.get(edits.yogaRoutes[id])
}

export function saveRemedy(ailmentId: string, remedyId: string, remedy: Remedy | null) {
  const edits = readEdits(snapshot())
  edits.remedies[ailmentId] = { ...edits.remedies[ailmentId], [remedyId]: remedy }
  saveEdits(edits)
}

export function savePractice(id: string, practice: YogaPractice | null) {
  const edits = readEdits(snapshot())
  edits.practices[id] = practice
  saveEdits(edits)
}

export function addAilment(details: Omit<Ailment, 'id' | 'slug'>) {
  const edits = readEdits(snapshot())
  const catalog = [...ailments, ...edits.addedAilments]
  const baseSlug = details.name.toLowerCase().normalize('NFKD')
    .replace(/\p{Mark}/gu, '').replace(/[^\p{Letter}\p{Number}]+/gu, '-').replace(/^-|-$/g, '') || 'ailment'
  let slug = baseSlug
  for (let suffix = 2; catalog.some((ailment) => ailment.slug === slug); suffix++) {
    slug = `${baseSlug}-${suffix}`
  }
  edits.addedAilments.push({ ...details, id: crypto.randomUUID(), slug })
  saveEdits(edits)
  return slug
}
