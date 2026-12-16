import { Alert, Card, Link, Stack, Typography } from '@mui/material'
import { Link as RouterLink, useParams } from 'react-router'
import { useCatalog } from './catalog'
import GuideList from './GuideList'
import { yogaGuides } from './yoga'

export function YogaHome() {
  return (
    <GuideList
      title="Yoga & Wellness"
      summary="Browse yoga videos by topic."
      guides={yogaGuides.map((guide) => ({
        name: guide.name,
        summary: `Watch the yoga video for ${guide.name.toLowerCase()}.`,
        path: `/yoga/${guide.slug}`,
      }))}
    />
  )
}

export function YogaDetail() {
  const ailments = useCatalog()
  const { slug } = useParams()
  const guide = yogaGuides.find((item) => item.slug === slug)

  if (!guide) {
    return <Alert severity="info"><Link component={RouterLink} to="/yoga">Browse yoga guides</Link></Alert>
  }

  const ailment = ailments.find((item) => item.yogaSlug === guide.slug)

  return (
    <Stack spacing={3}>
      <Link component={RouterLink} to="/yoga" sx={{ alignSelf: 'start' }}>All yoga guides</Link>
      <Typography component="h1" variant="h1">Yoga for {guide.name.toLowerCase()}</Typography>
      <Card variant="outlined" sx={{ p: { xs: 3, sm: 4 } }}>
        <Typography>
          Watch the <Link href={guide.video} target="_blank" rel="noopener noreferrer">yoga video for {guide.name.toLowerCase()}</Link> on YouTube.
        </Typography>
      </Card>
      {ailment && <Link component={RouterLink} to={`/ailments/${ailment.slug}`}>See remedies for {ailment.name}</Link>}
    </Stack>
  )
}
