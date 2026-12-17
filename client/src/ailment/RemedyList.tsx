import { useState } from 'react'
import { Box, Button, Card, Stack, Typography } from '@mui/material'
import type { Ailment } from './ailment'
import { saveRemedy } from './ailmentData'
import EntryIcon from '../shared/EntryIcon'
import EntryContent from '../shared/EntryContent'
import { isImageSource } from '../shared/media'
import EntryDialog from '../shared/EntryDialog'

/** Displays an ailment’s remedy cards and opens their edit or delete dialogs. */
export default function RemedyList({ ailment }: { ailment: Ailment }) {
  const [dialog, setDialog] = useState<{ deleting: boolean; id: string }>()
  const selected = ailment.homeRemedies.find((remedy) => remedy.id === dialog?.id)

  return (
    <Stack spacing={2}>
      {ailment.homeRemedies.length === 0 && <Typography color="text.secondary">No home remedies listed.</Typography>}
      {ailment.homeRemedies.map((remedy) => {
        const hasImage = isImageSource(remedy.icon)

        return (
          <Card component="article" variant="outlined" key={remedy.id}
            sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: hasImage ? '3fr 2fr' : '1fr' } }}>
            <Stack spacing={2} sx={{ p: { xs: 3, sm: 4, md: 5 } }}>
              <Typography component="h2" variant="h3">
                {!hasImage && <EntryIcon icon={remedy.icon} />}{remedy.name}
              </Typography>
              <EntryContent entry={remedy} />
              <Stack direction="row" spacing={1} sx={{ alignSelf: 'start' }}>
                <Button aria-label={`Edit ${remedy.name}`} onClick={() => setDialog({ id: remedy.id, deleting: false })}>Edit</Button>
                <Button color="error" aria-label={`Delete ${remedy.name}`}
                  onClick={() => setDialog({ id: remedy.id, deleting: true })}>Delete</Button>
              </Stack>
            </Stack>
            {hasImage && (
              <Box component="img" src={remedy.icon} alt="" width={640} height={640} loading="lazy"
                referrerPolicy="no-referrer"
                sx={{ width: '100%', height: { xs: 220, md: '100%' }, minHeight: 0, objectFit: 'cover', bgcolor: 'primary.dark' }} />
            )}
          </Card>
        )
      })}
      {dialog && selected && (
        <EntryDialog kind="remedy" deleting={dialog.deleting} value={selected}
          onSave={(remedy) => saveRemedy(ailment.id, selected.id, remedy)}
          onClose={() => setDialog(undefined)} />
      )}
    </Stack>
  )
}
