import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography,
} from '@mui/material'
import type { CatalogLink } from './ailments'
import { addAilment, useYogaCatalog } from './catalog'
import RelatedLinksField from './RelatedLinksField'
import RemedyFields from './RemedyFields'
import { remedyFields, toRemedy, validRemedy } from './remedyForm'

function newRemedy() {
  return { id: crypto.randomUUID(), fields: remedyFields() }
}

export default function AddAilmentDialog({ onClose, onSave }: { onClose: () => void; onSave: (slug: string) => void }) {
  const [name, setName] = useState('')
  const [aliases, setAliases] = useState('')
  const [yogaPractices, setYogaPractices] = useState<CatalogLink[]>([])
  const [remedies, setRemedies] = useState(() => [newRemedy()])
  const [error, setError] = useState('')
  const yogaOptions = useYogaCatalog().map((practice) => ({ name: practice.name, link: `/yoga/${practice.id}` }))

  function submit(event: FormEvent) {
    event.preventDefault()
    if (!name.trim() || remedies.some(({ fields }) => !validRemedy(fields))) {
      setError('Enter the ailment name and each remedy name. Reference links must be HTTP or HTTPS URLs.')
      return
    }

    let slug: string
    try {
      slug = addAilment({
        name: name.trim(),
        otherCommonNames: [...new Set(aliases.split(/[,\n]/).map((alias) => alias.trim()).filter(Boolean))],
        homeRemedies: remedies.map(({ id, fields }) => toRemedy(fields, id)),
        yogaPractices,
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
          <TextField label="Other common names" value={aliases} helperText="Separate names with commas."
            onChange={(event) => setAliases(event.target.value)} />
          <RelatedLinksField label="Yoga practices" options={yogaOptions} value={yogaPractices} onChange={setYogaPractices} />
          <Stack component="section" spacing={2} aria-labelledby="add-remedies-heading">
            <Typography id="add-remedies-heading" component="h3" variant="h3">Home remedies</Typography>
            {remedies.map(({ id, fields }, index) => (
              <Box key={id} component="fieldset" sx={{ minWidth: 0, m: 0, p: 2, border: 1, borderRadius: 2, borderColor: 'divider' }}>
                <Typography component="legend" sx={{ px: 1 }}>Remedy {index + 1}</Typography>
                <RemedyFields value={fields} onChange={(nextFields) => {
                  setRemedies((current) => current.map((item) => item.id === id ? { id, fields: nextFields } : item))
                }} />
                <Button color="error" aria-label={`Remove remedy ${index + 1}`} sx={{ mt: 1 }}
                  onClick={() => setRemedies((current) => current.filter((item) => item.id !== id))}>
                  Remove remedy
                </Button>
              </Box>
            ))}
            <Button variant="outlined" sx={{ alignSelf: 'start' }} onClick={() => {
              const remedy = newRemedy()
              setRemedies((current) => [...current, remedy])
            }}>Add remedy</Button>
          </Stack>
          {error && <Alert severity="error">{error}</Alert>}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button type="submit" variant="contained">Save ailment</Button>
      </DialogActions>
    </Dialog>
  )
}
