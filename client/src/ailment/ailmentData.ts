import type { Entry } from '../shared/entry'
import { updateStoredEdits, useStoredEdits } from '../shared/editStorage'
import { getYogaPractices } from '../yoga/yogaData'
import type { Ailment } from './ailment'
import ailmentsData from './ailments.json'

const ailments: Ailment[] = ailmentsData

export function useAilments() {
  const edits = useStoredEdits()
  const practices = getYogaPractices(edits.practices)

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

export function saveRemedy(ailmentId: string, remedyId: string, remedy: Entry | null) {
  updateStoredEdits((edits) => {
    edits.remedies[ailmentId] = { ...edits.remedies[ailmentId], [remedyId]: remedy }
  })
}

export function addAilment(details: Omit<Ailment, 'id' | 'slug'>) {
  return updateStoredEdits((edits) => {
    const existingAilments = [...ailments, ...edits.addedAilments]
    const baseSlug = details.name.toLowerCase().normalize('NFKD')
      .replace(/\p{Mark}/gu, '').replace(/[^\p{Letter}\p{Number}]+/gu, '-').replace(/^-|-$/g, '') || 'ailment'
    let slug = baseSlug
    for (let suffix = 2; existingAilments.some((ailment) => ailment.slug === slug); suffix++) {
      slug = `${baseSlug}-${suffix}`
    }
    edits.addedAilments.push({ ...details, id: crypto.randomUUID(), slug })
    return slug
  })
}
