import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography,
} from '@mui/material'
import { addAilment } from './catalog'
import RemedyFields from './RemedyFields'
import { remedyFields, toRemedy, validReference } from './remedyForm'

function newRemedy() {
  return { id: crypto.randomUUID(), fields: remedyFields() }
}

export default function AddAilmentDialog({
  onClose, onSave,
}: {
  onClose: () => void
  onSave: (slug: string) => void
}) {
  const [name, setName] = useState('')
  const [icon, setIcon] = useState('')
  const [aliases, setAliases] = useState('')
  const [remedies, setRemedies] = useState(() => [newRemedy()])
  const [error, setError] = useState('')

  function submit(event: FormEvent) {
    event.preventDefault()
    if (!name.trim() || remedies.some(({ fields }) => !fields.title.trim() || !validReference(fields.referenceLink))) {
      setError('Enter the ailment name and each remedy title. Reference links must be HTTP or HTTPS URLs.')
      return
    }

    let slug: string
    try {
      slug = addAilment({
        name: name.trim(),
        icon: icon.trim(),
        aliases: [...new Set(aliases.split(/[,\n]/).map((alias) => alias.trim()).filter(Boolean))],
        remedies: remedies.map(({ id, fields }) => toRemedy(fields, id)),
      })
    } catch {
      setError('Your browser could not save this ailment.')
      return
    }
    onSave(slug)
  }

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm" aria-labelledby="add-ailment-title"
      slotProps={{ paper: { component: 'form', onSubmit: submit } }}>
      <DialogTitle id="add-ailment-title">Add ailment</DialogTitle>
      <DialogContent dividers>
        <Stack spacing={3}>
          <TextField label="Ailment name" required autoFocus value={name} onChange={(event) => setName(event.target.value)} />
          <TextField label="Ailment icon" value={icon} helperText="Use an emoji or an image URL."
            onChange={(event) => setIcon(event.target.value)} />
          <TextField label="Other common names" value={aliases} helperText="Separate names with commas."
            onChange={(event) => setAliases(event.target.value)} />
          <Stack component="section" spacing={2} aria-labelledby="add-remedies-heading">
            <Typography id="add-remedies-heading" component="h3" variant="h3">Remedies</Typography>
            {remedies.map(({ id, fields }, index) => (
              <Box key={id} component="fieldset" sx={{ minWidth: 0, m: 0, p: 2, border: 1, borderRadius: 2, borderColor: 'divider' }}>
                <Typography component="legend" sx={{ px: 1 }}>Remedy {index + 1}</Typography>
                <RemedyFields value={fields} onChange={(nextFields) => {
                  setRemedies((current) => current.map((item) => item.id === id ? { id, fields: nextFields } : item))
                }} />
                <Button type="button" color="error" aria-label={`Remove remedy ${index + 1}`} sx={{ mt: 1 }}
                  onClick={() => setRemedies((current) => current.filter((item) => item.id !== id))}>
                  Remove remedy
                </Button>
              </Box>
            ))}
            <Button type="button" variant="outlined" sx={{ alignSelf: 'start' }}
              onClick={() => {
                const remedy = newRemedy()
                setRemedies((current) => [...current, remedy])
              }}>
              Add remedy
            </Button>
          </Stack>
          {error && <Alert severity="error">{error}</Alert>}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button type="button" onClick={onClose}>Cancel</Button>
        <Button type="submit" variant="contained">Save ailment</Button>
      </DialogActions>
    </Dialog>
  )
}
