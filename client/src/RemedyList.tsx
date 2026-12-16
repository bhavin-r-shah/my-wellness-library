import { useState } from 'react'
import { Button, Card, Stack, Typography } from '@mui/material'
import type { Ailment } from './ailments'
import { saveRemedy } from './catalog'
import CatalogIcon from './CatalogIcon'
import EntryContent from './EntryContent'
import RemedyDialog from './RemedyDialog'

export default function RemedyList({ ailment }: { ailment: Ailment }) {
  const [dialog, setDialog] = useState<{ deleting: boolean; id: string }>()
  const selected = ailment.homeRemedies.find((remedy) => remedy.id === dialog?.id)

  return (
    <Stack spacing={2}>
      {ailment.homeRemedies.length === 0 && <Typography color="text.secondary">No home remedies listed.</Typography>}
      {ailment.homeRemedies.map((remedy) => (
        <Card component="article" variant="outlined" key={remedy.id}>
          <Stack spacing={2} sx={{ p: { xs: 3, sm: 4 } }}>
            <Typography component="h2" variant="h3"><CatalogIcon icon={remedy.icon} />{remedy.name}</Typography>
            <EntryContent entry={remedy} />
            <Stack direction="row" spacing={1} sx={{ alignSelf: 'start' }}>
              <Button aria-label={`Edit ${remedy.name}`} onClick={() => setDialog({ id: remedy.id, deleting: false })}>Edit</Button>
              <Button color="error" aria-label={`Delete ${remedy.name}`}
                onClick={() => setDialog({ id: remedy.id, deleting: true })}>Delete</Button>
            </Stack>
          </Stack>
        </Card>
      ))}
      {dialog && selected && (
        <RemedyDialog kind="remedy" deleting={dialog.deleting} value={selected}
          onSave={(remedy) => saveRemedy(ailment.id, selected.id, remedy)}
          onClose={() => setDialog(undefined)} />
      )}
    </Stack>
  )
}
