import { useEffect, useState } from 'react'
import {
  Alert, Box, Button, Card, Link, Stack, Typography,
} from '@mui/material'
import { Link as RouterLink, useParams } from 'react-router'
import type { Ailment as AilmentRecord } from './ailments'
import { useCatalog } from './catalog'
import CatalogIcon from './CatalogIcon'
import RemedyDialog from './RemedyDialog'

export default function Ailment() {
  const { slug } = useParams()
  const ailment = useCatalog().find((item) => item.slug === slug)

  useEffect(() => {
    document.title = ailment ? `${ailment.name} | My Wellness Library` : 'My Wellness Library'
  }, [ailment])

  if (!ailment) {
    return <Alert severity="info">Choose an ailment from the menu to see its remedies.</Alert>
  }

  return <AilmentDetails key={ailment.id} ailment={ailment} />
}

function AilmentDetails({ ailment }: { ailment: AilmentRecord }) {
  const [dialog, setDialog] = useState<{ action: 'edit' | 'delete'; id: string }>()
  const selectedRemedy = ailment.remedies.find((remedy) => remedy.id === dialog?.id)

  return (
    <Stack spacing={{ xs: 4, sm: 5 }}>
      <Box>
        <Typography variant="overline" color="primary.main">Ailment guide</Typography>
        <Typography component="h1" variant="h1"><CatalogIcon icon={ailment.icon} />{ailment.name}</Typography>
        {ailment.summary && (
          <Typography color="text.secondary" sx={{ mt: 1.5, fontSize: '1.125rem' }}>{ailment.summary}</Typography>
        )}
        {ailment.aliases.length > 0 && (
          <Typography color="text.secondary" sx={{ mt: 1 }}>Also known as {ailment.aliases.join(', ')}</Typography>
        )}
      </Box>

      <Stack component="section" aria-labelledby="remedies-heading" spacing={2}>
        <Typography id="remedies-heading" component="h2" variant="h2">Home remedies</Typography>
        {ailment.remedies.length === 0 && <Typography color="text.secondary">No remedies listed.</Typography>}
        {ailment.remedies.map((remedy) => (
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

      {ailment.care && <Box component="aside" aria-labelledby="care-heading" sx={{ bgcolor: '#e9eee4', borderRadius: 2, p: { xs: 3, sm: 4 } }}>
        <Typography id="care-heading" component="h2" variant="h3">When to seek care</Typography>
        <Typography sx={{ my: 1 }}>{ailment.care.guidance}</Typography>
        <Link href={ailment.care.source.url} target="_blank" rel="noopener noreferrer" underline="hover" sx={{ fontWeight: 600 }}>{ailment.care.source.name}</Link>
      </Box>}
      {dialog && selectedRemedy && (
        <RemedyDialog action={dialog.action} ailmentId={ailment.id} remedy={selectedRemedy}
          onClose={() => setDialog(undefined)} />
      )}
    </Stack>
  )
}
