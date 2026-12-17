import { useSyncExternalStore } from 'react'
import type { Ailment } from '../ailment/ailment'
import type { YogaPractice } from '../yoga/yoga'
import type { Entry } from './entry'
import { builtinYogaRoutes, migrateStoredEdits } from './legacyEdits'

const storageKey = 'wellness-library.catalog.v2'
const previousKey = 'wellness-library.catalog.v1'
const catalogChanged = 'wellness-catalog-changed'

type StoredEdits = {
  addedAilments: Ailment[]
  remedies: Record<string, Record<string, Entry | null>>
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

function readEdits(stored: string | null): StoredEdits {
  if (stored) {
    try {
      const data = JSON.parse(stored)
      if (data && ('addedAilments' in data || 'remedies' in data || 'addedYogaGuides' in data)) {
        return data.practices ? data : migrateStoredEdits(data)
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

function saveEdits(edits: StoredEdits) {
  localStorage.setItem(storageKey, JSON.stringify(edits))
  window.dispatchEvent(new Event(catalogChanged))
}

export function useStoredEdits() {
  return readEdits(useSyncExternalStore(subscribe, snapshot))
}

export function updateStoredEdits<T>(update: (edits: StoredEdits) => T) {
  const edits = readEdits(snapshot())
  const result = update(edits)
  saveEdits(edits)
  return result
}
