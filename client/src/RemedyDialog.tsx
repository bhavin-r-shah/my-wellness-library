import { useState } from 'react'
import type { FormEvent } from 'react'
import { Alert, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Stack } from '@mui/material'
import type { CatalogLink, Remedy, YogaPractice } from './ailments'
import RelatedLinksField from './RelatedLinksField'
import RemedyFields from './RemedyFields'
import { remedyFields, toRemedy, validRemedy } from './remedyForm'

type EditorProps =
  | { kind: 'remedy'; value: Remedy; onSave: (value: Remedy | null) => void }
  | { kind: 'yoga practice'; value?: YogaPractice; ailments: CatalogLink[]; onSave: (value: YogaPractice | null) => void }

export default function RemedyDialog({
  deleting = false, onClose, ...editor
}: EditorProps & { deleting?: boolean; onClose: () => void }) {
  const [fields, setFields] = useState(() => remedyFields(editor.value))
  const [relatedAilments, setRelatedAilments] = useState(() => editor.kind === 'yoga practice' ? editor.value?.relatedAilments ?? [] : [])
  const [error, setError] = useState('')
  const action = deleting ? 'Delete' : editor.value ? 'Edit' : 'Add'

  function submit(event: FormEvent) {
    event.preventDefault()
    if (!deleting && !validRemedy(fields)) {
      setError('Enter a name and use HTTP or HTTPS URLs for reference links.')
      return
    }

    try {
      const remedy = deleting ? null : toRemedy(fields, editor.value?.id ?? crypto.randomUUID())
      if (editor.kind === 'yoga practice') {
        editor.onSave(remedy && { ...remedy, relatedAilments })
      } else {
        editor.onSave(remedy)
      }
      onClose()
    } catch {
      setError('Your browser could not save this change.')
    }
  }

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm" aria-labelledby="remedy-dialog-title"
      slotProps={{ paper: { component: 'form', onSubmit: submit } }}>
      <DialogTitle id="remedy-dialog-title">{action} {editor.kind}{deleting ? '?' : ''}</DialogTitle>
      <DialogContent dividers>
        <Stack spacing={2}>
          {deleting ? (
            <DialogContentText>Remove “{editor.value?.name}”?</DialogContentText>
          ) : (
            <>
              <RemedyFields value={fields} onChange={setFields} mediaLabel={editor.kind === 'remedy' ? 'Image' : 'Icon'} />
              {editor.kind === 'yoga practice' && (
                <RelatedLinksField label="Related ailments" options={editor.ailments}
                  value={relatedAilments} onChange={setRelatedAilments} />
              )}
            </>
          )}
          {error && <Alert severity="error">{error}</Alert>}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} autoFocus={deleting}>Cancel</Button>
        <Button type="submit" variant="contained" color={deleting ? 'error' : 'primary'}>
          {deleting ? 'Delete' : 'Save'} {editor.kind}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
