import { useEffect } from 'react'
import {
  Alert, Box, Link, Stack, Typography,
} from '@mui/material'
import { useParams } from 'react-router'
import { useCatalog } from './catalog'
import CatalogIcon from './CatalogIcon'
import RemedyList from './RemedyList'
import RelatedLinks from './RelatedLinks'

export default function Ailment() {
  const { slug } = useParams()
  const ailment = useCatalog().find((item) => item.slug === slug)

  useEffect(() => {
    document.title = ailment ? `${ailment.name} | My Wellness Library` : 'My Wellness Library'
  }, [ailment])

  if (!ailment) {
    return <Alert severity="info">Choose an ailment from the menu to see its remedies.</Alert>
  }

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

      <RemedyList key={ailment.id} guide={ailment} section="ailments" />
      <RelatedLinks heading="h2" title="Related yoga practices" links={ailment.relatedYogaPractices} />

      {ailment.care && <Box component="aside" aria-labelledby="care-heading" sx={{ bgcolor: '#e9eee4', borderRadius: 2, p: { xs: 3, sm: 4 } }}>
        <Typography id="care-heading" component="h2" variant="h3">When to seek care</Typography>
        <Typography sx={{ my: 1 }}>{ailment.care.guidance}</Typography>
        <Link href={ailment.care.source.url} target="_blank" rel="noopener noreferrer" underline="hover" sx={{ fontWeight: 600 }}>{ailment.care.source.name}</Link>
      </Box>}
    </Stack>
  )
}
