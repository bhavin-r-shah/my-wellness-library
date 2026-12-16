import { useEffect, useState } from 'react'
import { Alert, Button, Link, Stack, Typography } from '@mui/material'
import { Link as RouterLink, Navigate, useLocation, useNavigate, useParams } from 'react-router'
import type { YogaPractice } from './ailments'
import { savePractice, useCatalog, useYogaPractice } from './catalog'
import CatalogIcon from './CatalogIcon'
import EntryContent from './EntryContent'
import RelatedLinks from './RelatedLinks'
import RemedyDialog from './RemedyDialog'

export function YogaDetail() {
  const { slug } = useParams()
  const { hash } = useLocation()
  const practice = useYogaPractice(slug, hash)
  const title = practice ? `${practice.name} | Yoga & Wellness` : 'Yoga & Wellness'

  useEffect(() => {
    document.title = `${title} | My Wellness Library`
  }, [title])

  if (!practice) {
    return <Alert severity="info"><Link component={RouterLink} to="/yoga">Browse yoga practices</Link></Alert>
  }
  if (slug !== practice.id || hash) {
    return <Navigate to={`/yoga/${practice.id}`} replace />
  }

  return <PracticeDetails key={practice.id} practice={practice} />
}

function PracticeDetails({ practice }: { practice: YogaPractice }) {
  const ailments = useCatalog()
  const navigate = useNavigate()
  const [action, setAction] = useState<'edit' | 'delete'>()

  return (
    <Stack spacing={3}>
      <Link component={RouterLink} to="/yoga" sx={{ alignSelf: 'start' }}>All yoga practices</Link>
      <Typography component="h1" variant="h1"><CatalogIcon icon={practice.icon} />{practice.name}</Typography>
      <EntryContent entry={practice} />
      <RelatedLinks title="Related ailments" links={practice.relatedAilments} />
      <Stack direction="row" spacing={1}>
        <Button variant="outlined" onClick={() => setAction('edit')}>Edit yoga practice</Button>
        <Button color="error" onClick={() => setAction('delete')}>Delete yoga practice</Button>
      </Stack>
      {action && (
        <RemedyDialog kind="yoga practice" value={practice} deleting={action === 'delete'}
          ailments={ailments.map(({ name, slug }) => ({ name, link: `/ailments/${slug}` }))}
          onClose={() => setAction(undefined)} onSave={(nextPractice) => {
            savePractice(practice.id, nextPractice)
            if (!nextPractice) navigate('/yoga')
          }} />
      )}
    </Stack>
  )
}
