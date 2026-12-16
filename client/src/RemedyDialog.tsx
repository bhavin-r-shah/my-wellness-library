import { useState } from 'react'
import type { FormEvent } from 'react'
import { Alert, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Stack } from '@mui/material'
import type { Remedy } from './ailments'
import { catalogLabels, saveRemedy } from './catalog'
import type { CatalogSection } from './catalog'
import RemedyFields from './RemedyFields'
import { remedyFields, toRemedy, validReference } from './remedyForm'

export default function RemedyDialog({
  action, section, guideId, remedy, onClose,
}: {
  action: 'edit' | 'delete'
  section: CatalogSection
  guideId: string
  remedy: Remedy
  onClose: () => void
}) {
  const [fields, setFields] = useState(() => remedyFields(remedy))
  const [error, setError] = useState('')
  const deleting = action === 'delete'
  const { guide, entry } = catalogLabels[section]

  function submit(event: FormEvent) {
    event.preventDefault()
    if (!deleting && (!fields.title.trim() || !validReference(fields.referenceLink))) {
      setError('Enter a title and use an HTTP or HTTPS URL for the reference link.')
      return
    }
    try {
      saveRemedy(guideId, remedy.id, deleting ? null : toRemedy(fields, remedy.id, remedy))
      onClose()
    } catch {
      setError('Your browser could not save this change.')
    }
  }

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm" aria-labelledby="remedy-dialog-title"
      slotProps={{ paper: { component: 'form', onSubmit: submit } }}>
      <DialogTitle id="remedy-dialog-title">{deleting ? `Delete ${entry}?` : `Edit ${entry}`}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ pt: 1 }}>
          {deleting
            ? <DialogContentText>Remove “{remedy.name}” from this {guide}?</DialogContentText>
            : <RemedyFields value={fields} showRelatedAilments={section === 'yoga'} onChange={setFields} />}
          {error && <Alert severity="error">{error}</Alert>}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} autoFocus={deleting}>Cancel</Button>
        <Button type="submit" variant="contained" color={deleting ? 'error' : 'primary'}>
          {deleting ? `Delete ${entry}` : `Save ${entry}`}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
