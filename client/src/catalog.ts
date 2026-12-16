import { useSyncExternalStore } from 'react'
import { ailments } from './ailments'
import type { Ailment, CatalogGuide, Remedy } from './ailments'
import { yogaGuides } from './yoga'

const storageKey = 'wellness-library.catalog.v1'
const catalogChanged = 'wellness-catalog-changed'

export type CatalogSection = 'ailments' | 'yoga'

export const catalogLabels = {
  ailments: { guide: 'ailment', entry: 'remedy', entries: 'remedies' },
  yoga: { guide: 'yoga guide', entry: 'practice', entries: 'practices' },
}

type CatalogEdits = {
  addedAilments: Ailment[]
  addedYogaGuides?: CatalogGuide[]
  remedies: Record<string, Record<string, Remedy | null>>
}

function snapshot() {
  try {
    return localStorage.getItem(storageKey)
  } catch {
    return null
  }
}

function readEdits(stored: string | null): CatalogEdits {
  try {
    const edits = stored && JSON.parse(stored)
    if (edits && Array.isArray(edits.addedAilments) && edits.remedies && typeof edits.remedies === 'object') {
      return edits
    }
  } catch {
    // A missing or unreadable snapshot falls back to the built-in catalog.
  }
  return { addedAilments: [], remedies: {} }
}

function subscribe(listener: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) listener()
  }

  window.addEventListener('storage', onStorage)
  window.addEventListener(catalogChanged, listener)
  return () => {
    window.removeEventListener('storage', onStorage)
    window.removeEventListener(catalogChanged, listener)
  }
}

function applyEdits<T extends CatalogGuide>(guides: T[], edits: CatalogEdits): T[] {
  return guides.map((guide) => {
    const changes = edits.remedies[guide.id]
    if (!changes) return guide

    return {
      ...guide,
      remedies: guide.remedies.flatMap((remedy) => {
        const change = changes[remedy.id]
        return change === null ? [] : [change ?? remedy]
      }),
    }
  })
}

function saveEdits(edits: CatalogEdits) {
  localStorage.setItem(storageKey, JSON.stringify(edits))
  window.dispatchEvent(new Event(catalogChanged))
}

export function useCatalog() {
  const stored = useSyncExternalStore(subscribe, snapshot)
  const edits = readEdits(stored)
  return applyEdits([...ailments, ...edits.addedAilments], edits)
}

export function useYogaCatalog() {
  const stored = useSyncExternalStore(subscribe, snapshot)
  const edits = readEdits(stored)
  return applyEdits([...yogaGuides, ...(edits.addedYogaGuides ?? [])], edits)
}

export function saveRemedy(guideId: string, remedyId: string, remedy: Remedy | null) {
  const edits = readEdits(snapshot())
  edits.remedies[guideId] = { ...edits.remedies[guideId], [remedyId]: remedy }
  saveEdits(edits)
}

export function addCatalogGuide(section: CatalogSection, details: Pick<CatalogGuide, 'name' | 'icon' | 'aliases' | 'remedies'>) {
  const edits = readEdits(snapshot())
  const addingYoga = section === 'yoga'
  const custom = addingYoga ? (edits.addedYogaGuides ??= []) : edits.addedAilments
  const catalog = [...(addingYoga ? yogaGuides : ailments), ...custom]
  const id = crypto.randomUUID()
  const baseSlug = details.name.toLowerCase().normalize('NFKD')
    .replace(/\p{Mark}/gu, '').replace(/[^\p{Letter}\p{Number}]+/gu, '-').replace(/^-|-$/g, '') || (addingYoga ? 'yoga-guide' : 'ailment')
  let slug = baseSlug
  for (let suffix = 2; catalog.some((guide) => guide.slug === slug); suffix++) {
    slug = `${baseSlug}-${suffix}`
  }

  custom.push({ ...details, id, slug, summary: '' })
  saveEdits(edits)
  return slug
}
