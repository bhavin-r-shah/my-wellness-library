import { Stack, TextField } from '@mui/material'
import type { AilmentLink } from './ailments'
import { useCatalog } from './catalog'
import RelatedLinksField from './RelatedLinksField'
import type { RemedyFieldsValue } from './remedyForm'

export default function RemedyFields({
  value, showRelatedAilments, onChange,
}: {
  value: RemedyFieldsValue
  showRelatedAilments?: boolean
  onChange: (value: RemedyFieldsValue) => void
}) {
  return (
    <Stack spacing={2}>
      <TextField label="Title" required value={value.title}
        onChange={(event) => onChange({ ...value, title: event.target.value })} />
      <TextField label="Icon" value={value.icon} helperText="Use an emoji or an image URL."
        onChange={(event) => onChange({ ...value, icon: event.target.value })} />
      <TextField label="Steps" multiline minRows={3} value={value.steps}
        onChange={(event) => onChange({ ...value, steps: event.target.value })} />
      <TextField label="Reference link" type="url" value={value.referenceLink}
        onChange={(event) => onChange({ ...value, referenceLink: event.target.value })} />
      {showRelatedAilments && (
        <RelatedAilmentsField value={value.relatedAilments ?? []}
          onChange={(relatedAilments) => onChange({ ...value, relatedAilments })} />
      )}
    </Stack>
  )
}

function RelatedAilmentsField({ value, onChange }: { value: AilmentLink[]; onChange: (links: AilmentLink[]) => void }) {
  const options = useCatalog().map((ailment) => ({ name: ailment.name, link: `/ailments/${ailment.slug}` }))
  return (
    <RelatedLinksField label="Related ailments" options={options}
      value={value.map(({ name, lnk }) => ({ name, link: lnk }))}
      onChange={(links) => onChange(links.map(({ name, link }) => ({ name, lnk: link })))} />
  )
}
