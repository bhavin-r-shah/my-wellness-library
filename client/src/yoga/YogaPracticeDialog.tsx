import { useState } from 'react'
import { useAilments } from '../ailment/ailmentData'
import EntryDialog from '../shared/EntryDialog'
import RelatedLinksField from '../shared/RelatedLinksField'
import type { YogaPractice } from './yoga'

/** Adds related ailment selection to the shared entry dialog for yoga practices. */
export default function YogaPracticeDialog({
  value, deleting, onClose, onSave,
}: {
  value?: YogaPractice
  deleting?: boolean
  onClose: () => void
  onSave: (practice: YogaPractice | null) => void
}) {
  const [relatedAilments, setRelatedAilments] = useState(() => value?.relatedAilments ?? [])
  const options = useAilments().map(({ name, slug }) => ({ name, link: `/ailments/${slug}` }))

  return (
    <EntryDialog kind="yoga practice" value={value} deleting={deleting} onClose={onClose}
      onSave={(entry) => onSave(entry && { ...entry, relatedAilments })}>
      <RelatedLinksField label="Related ailments" options={options}
        value={relatedAilments} onChange={setRelatedAilments} />
    </EntryDialog>
  )
}
