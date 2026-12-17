import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Alert, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Stack } from '@mui/material'
import type { Entry } from './entry'
import EntryFields from './EntryFields'
import { entryFields, toEntry, validEntry } from './entryForm'

type EntryDialogProps = {
  kind: 'remedy' | 'yoga practice'
  value?: Entry
  deleting?: boolean
  children?: ReactNode
  onSave: (entry: Entry | null) => void
  onClose: () => void
}

/** Provides the shared form and delete confirmation for remedies and yoga practices. */
export default function EntryDialog({
  deleting = false, kind, value, children, onClose, onSave,
}: EntryDialogProps) {
  const [fields, setFields] = useState(() => entryFields(value))
  const [error, setError] = useState('')
  const action = deleting ? 'Delete' : value ? 'Edit' : 'Add'

  /** Validates form changes, keeps an existing ID or creates one, and passes the result to the save handler. */
  function submit(event: FormEvent) {
    event.preventDefault()
    if (!deleting && !validEntry(fields)) {
      setError('Enter a name and use HTTP or HTTPS URLs for reference links.')
      return
    }

    try {
      onSave(deleting ? null : toEntry(fields, value?.id ?? crypto.randomUUID()))
      onClose()
    } catch {
      setError('Your browser could not save this change.')
    }
  }

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm" aria-labelledby="entry-dialog-title"
      slotProps={{ paper: { component: 'form', onSubmit: submit } }}>
      <DialogTitle id="entry-dialog-title">{action} {kind}{deleting ? '?' : ''}</DialogTitle>
      <DialogContent dividers>
        <Stack spacing={2}>
          {deleting ? (
            <DialogContentText>Remove “{value?.name}”?</DialogContentText>
          ) : (
            <>
              <EntryFields value={fields} onChange={setFields} mediaLabel={kind === 'remedy' ? 'Image' : 'Icon'} />
              {children}
            </>
          )}
          {error && <Alert severity="error">{error}</Alert>}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} autoFocus={deleting}>Cancel</Button>
        <Button type="submit" variant="contained" color={deleting ? 'error' : 'primary'}>
          {deleting ? 'Delete' : 'Save'} {kind}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
