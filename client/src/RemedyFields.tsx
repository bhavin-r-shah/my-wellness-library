import { Stack, TextField } from '@mui/material'
import type { RemedyFieldsValue } from './remedyForm'

export default function RemedyFields({
  value, onChange,
}: {
  value: RemedyFieldsValue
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
    </Stack>
  )
}
