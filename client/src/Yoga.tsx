import { useEffect } from 'react'
import { Alert, Box, Link, Stack, Typography } from '@mui/material'
import { Link as RouterLink, useParams } from 'react-router'
import { useCatalog, useYogaCatalog } from './catalog'
import CatalogIcon from './CatalogIcon'
import RemedyList from './RemedyList'

export function YogaDetail() {
  const ailments = useCatalog()
  const { slug } = useParams()
  const guide = useYogaCatalog().find((item) => item.slug === slug)
  const title = guide ? `${guide.name} | Yoga & Wellness` : 'Yoga & Wellness'

  useEffect(() => {
    document.title = `${title} | My Wellness Library`
  }, [title])

  if (!guide) {
    return <Alert severity="info"><Link component={RouterLink} to="/yoga">Browse yoga guides</Link></Alert>
  }

  const ailment = ailments.find((item) => item.yogaSlug === guide.slug)

  return (
    <Stack spacing={3}>
      <Link component={RouterLink} to="/yoga" sx={{ alignSelf: 'start' }}>All yoga guides</Link>
      <Box>
        <Typography variant="overline" color="primary.main">Yoga guide</Typography>
        <Typography component="h1" variant="h1"><CatalogIcon icon={guide.icon} />{guide.name}</Typography>
        {guide.aliases.length > 0 && (
          <Typography color="text.secondary" sx={{ mt: 1 }}>Also known as {guide.aliases.join(', ')}</Typography>
        )}
      </Box>
      <RemedyList key={guide.id} guide={guide} section="yoga" />
      {ailment && <Link component={RouterLink} to={`/ailments/${ailment.slug}`}>See remedies for {ailment.name}</Link>}
    </Stack>
  )
}
