import { useState } from 'react'
import { Box, Button, Card, Link, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router'
import type { CatalogGuide } from './ailments'
import { catalogLabels } from './catalog'
import type { CatalogSection } from './catalog'
import CatalogIcon from './CatalogIcon'
import RemedyDialog from './RemedyDialog'

export default function RemedyList({ guide, section }: { guide: CatalogGuide; section: CatalogSection }) {
  const [dialog, setDialog] = useState<{ action: 'edit' | 'delete'; id: string }>()
  const selectedRemedy = guide.remedies.find((remedy) => remedy.id === dialog?.id)
  const { entries } = catalogLabels[section]

  return (
    <>
      <Stack component="section" aria-labelledby="catalog-entries-heading" spacing={2}>
        <Typography id="catalog-entries-heading" component="h2" variant="h2">{section === 'ailments' ? 'Home remedies' : 'Practices'}</Typography>
        {guide.remedies.length === 0 && <Typography color="text.secondary">No {entries} listed.</Typography>}
        {guide.remedies.map((remedy) => (
          <Card component="article" variant="outlined" key={remedy.id} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: remedy.image ? '3fr 2fr' : '1fr' } }}>
            <Stack spacing={2} sx={{ p: { xs: 3, sm: 4, md: 5 } }}>
              <Typography component="h3" variant="h3"><CatalogIcon icon={remedy.icon} />{remedy.name}</Typography>
              {(remedy.summary || (remedy.inlineSource && remedy.source)) && <Typography sx={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                {remedy.summary}
                {remedy.inlineSource && remedy.source && (
                  <> <Link href={remedy.source.url} target="_blank" rel="noopener noreferrer">{remedy.source.name}</Link>.</>
                )}
              </Typography>}
              {remedy.note && <Typography color="text.secondary">{remedy.note}</Typography>}
              {remedy.source && !remedy.inlineSource && (
                <Link href={remedy.source.url} target="_blank" rel="noopener noreferrer" sx={{ alignSelf: 'flex-start', fontWeight: 600 }} underline="hover">
                  {remedy.source.name}
                </Link>
              )}
              {remedy.yogaSlug && (
                <Link component={RouterLink} to={`/yoga/${remedy.yogaSlug}`} sx={{ alignSelf: 'start' }}>
                  View the yoga guide
                </Link>
              )}
              <Stack direction="row" spacing={1} sx={{ alignSelf: 'start' }}>
                <Button aria-label={`Edit ${remedy.name}`}
                  onClick={() => setDialog({ action: 'edit', id: remedy.id })}>Edit</Button>
                <Button color="error" aria-label={`Delete ${remedy.name}`}
                  onClick={() => setDialog({ action: 'delete', id: remedy.id })}>Delete</Button>
              </Stack>
            </Stack>
            {remedy.image && <Box
              component="img"
              src={remedy.image.src}
              alt={remedy.image.alt}
              width={640}
              height={640}
              sx={{ width: '100%', height: { xs: 220, md: '100%' }, minHeight: 0, objectFit: 'cover', bgcolor: 'primary.dark' }}
            />}
          </Card>
        ))}
      </Stack>
      {dialog && selectedRemedy && (
        <RemedyDialog action={dialog.action} section={section} guideId={guide.id} remedy={selectedRemedy}
          onClose={() => setDialog(undefined)} />
      )}
    </>
  )
}
