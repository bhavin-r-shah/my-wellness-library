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

/** Reads a local storage key and returns null if the browser blocks access. */
function storedValue(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

/** Returns the current storage payload, falling back to the previous format when needed. */
const snapshot = () => storedValue(storageKey) ?? storedValue(previousKey)

/** Parses browser edits, migrating older data or returning defaults when it cannot be read. */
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

/** Listens for saved edits from this tab and other tabs and returns a cleanup function. */
function subscribe(listener: () => void) {
  /** Notifies subscribers when another tab changes the relevant keys or clears local storage. */
  function onStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === previousKey || event.key === null) listener()
  }

  window.addEventListener('storage', onStorage)
  // The browser storage event only reaches other tabs.
  window.addEventListener(catalogChanged, listener)
  return () => {
    window.removeEventListener('storage', onStorage)
    window.removeEventListener(catalogChanged, listener)
  }
}

/** Writes edits to local storage and notifies subscribers in the current tab. */
function saveEdits(edits: StoredEdits) {
  localStorage.setItem(storageKey, JSON.stringify(edits))
  window.dispatchEvent(new Event(catalogChanged))
}

/** Reads saved edits and keeps React in sync when storage changes. */
export function useStoredEdits() {
  return readEdits(useSyncExternalStore(subscribe, snapshot))
}

/** Reads the latest edits, applies an update, saves it, and returns the update’s result. */
export function updateStoredEdits<T>(update: (edits: StoredEdits) => T) {
  const edits = readEdits(snapshot())
  const result = update(edits)
  saveEdits(edits)
  return result
}
