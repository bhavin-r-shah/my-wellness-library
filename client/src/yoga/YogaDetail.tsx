import { useEffect, useState } from 'react'
import { Alert, Button, Link, Stack, Typography } from '@mui/material'
import { Link as RouterLink, Navigate, useLocation, useNavigate, useParams } from 'react-router'
import type { YogaPractice } from './yoga'
import { savePractice, useYogaPractice } from './yogaData'
import EntryIcon from '../shared/EntryIcon'
import EntryContent from '../shared/EntryContent'
import RelatedLinks from '../shared/RelatedLinks'
import YogaPracticeDialog from './YogaPracticeDialog'

/** Finds the yoga practice for the current URL and redirects older URLs to its current address. */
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
  // Replace the old URL so the back button skips the redirect.
  if (slug !== practice.id || hash) {
    return <Navigate to={`/yoga/${practice.id}`} replace />
  }

  return <PracticeDetails key={practice.id} practice={practice} />
}

/** Displays a yoga practice, its related ailments, and its edit and delete actions. */
function PracticeDetails({ practice }: { practice: YogaPractice }) {
  const navigate = useNavigate()
  const [action, setAction] = useState<'edit' | 'delete'>()

  return (
    <Stack spacing={3}>
      <Link component={RouterLink} to="/yoga" sx={{ alignSelf: 'start' }}>All yoga practices</Link>
      <Typography component="h1" variant="h1"><EntryIcon icon={practice.icon} />{practice.name}</Typography>
      <EntryContent entry={practice} />
      <RelatedLinks title="Related ailments" links={practice.relatedAilments} />
      <Stack direction="row" spacing={1}>
        <Button variant="outlined" onClick={() => setAction('edit')}>Edit yoga practice</Button>
        <Button color="error" onClick={() => setAction('delete')}>Delete yoga practice</Button>
      </Stack>
      {action && (
        <YogaPracticeDialog value={practice} deleting={action === 'delete'}
          onClose={() => setAction(undefined)} onSave={(nextPractice) => {
            savePractice(practice.id, nextPractice)
            if (!nextPractice) navigate('/yoga')
          }} />
      )}
    </Stack>
  )
}
