import { useSyncExternalStore } from 'react'
import { ailments } from './ailments'
import type { Ailment, Remedy } from './ailments'

const storageKey = 'wellness-library.catalog.v1'
const catalogChanged = 'wellness-catalog-changed'

type CatalogEdits = {
  addedAilments: Ailment[]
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

function applyEdits(edits: CatalogEdits) {
  return [...ailments, ...edits.addedAilments].map((ailment) => {
    const changes = edits.remedies[ailment.id]
    if (!changes) return ailment

    return {
      ...ailment,
      remedies: ailment.remedies.flatMap((remedy) => {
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
  return applyEdits(readEdits(stored))
}

export function saveRemedy(ailmentId: string, remedyId: string, remedy: Remedy | null) {
  const edits = readEdits(snapshot())
  edits.remedies[ailmentId] = { ...edits.remedies[ailmentId], [remedyId]: remedy }
  saveEdits(edits)
}

export function addAilment(details: Pick<Ailment, 'name' | 'icon' | 'aliases' | 'remedies'>) {
  const edits = readEdits(snapshot())
  const catalog = applyEdits(edits)
  const id = crypto.randomUUID()
  const baseSlug = details.name.toLowerCase().normalize('NFKD')
    .replace(/\p{Mark}/gu, '').replace(/[^\p{Letter}\p{Number}]+/gu, '-').replace(/^-|-$/g, '') || 'ailment'
  let slug = baseSlug
  for (let suffix = 2; catalog.some((ailment) => ailment.slug === slug); suffix++) {
    slug = `${baseSlug}-${suffix}`
  }

  edits.addedAilments.push({ ...details, id, slug, summary: '' })
  saveEdits(edits)
  return slug
}
