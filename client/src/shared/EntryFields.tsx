import { Button, Stack, TextField, Typography } from '@mui/material'
import type { EntryFieldsValue } from './entryForm'

/** Renders controlled fields for an entry’s name, image or icon, details, and reference links. */
export default function EntryFields({
  value, onChange, mediaLabel = 'Image',
}: {
  value: EntryFieldsValue
  mediaLabel?: 'Image' | 'Icon'
  onChange: (value: EntryFieldsValue) => void
}) {
  return (
    <Stack spacing={2}>
      <TextField label="Name" required value={value.name}
        onChange={(event) => onChange({ ...value, name: event.target.value })} />
      <TextField label={mediaLabel} value={value.icon} helperText="Use an image URL or an emoji."
        onChange={(event) => onChange({ ...value, icon: event.target.value })} />
      <TextField label="Details" multiline minRows={3} value={value.details}
        onChange={(event) => onChange({ ...value, details: event.target.value })} />
      <Stack spacing={2}>
        <Typography sx={{ fontWeight: 650 }}>Reference links</Typography>
        {value.referenceLinks.map(({ name, link }, index) => (
          <Stack key={index} spacing={1} sx={{ pl: 2, borderLeft: 1, borderColor: 'divider' }}>
            <TextField label={`Link label ${index + 1}`} value={name}
              onChange={(event) => onChange({
                ...value,
                referenceLinks: value.referenceLinks.map((item, i) => i === index ? { ...item, name: event.target.value } : item),
              })} />
            <TextField label={`Reference URL ${index + 1}`} type="url" required value={link}
              onChange={(event) => onChange({
                ...value,
                referenceLinks: value.referenceLinks.map((item, i) => i === index ? { ...item, link: event.target.value } : item),
              })} />
            <Button sx={{ alignSelf: 'flex-start' }} color="error"
              aria-label={`Remove reference link ${index + 1}`}
              onClick={() => onChange({ ...value, referenceLinks: value.referenceLinks.filter((_, i) => i !== index) })}>
              Remove link
            </Button>
          </Stack>
        ))}
        <Button variant="outlined" sx={{ alignSelf: 'flex-start' }}
          onClick={() => onChange({ ...value, referenceLinks: [...value.referenceLinks, { name: '', link: '' }] })}>
          Add reference link
        </Button>
      </Stack>
    </Stack>
  )
}
