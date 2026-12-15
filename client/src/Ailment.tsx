import { useEffect } from 'react'
import {
  Alert, Box, Card, Link, Stack, Typography,
} from '@mui/material'
import { useParams } from 'react-router'
import { ailments } from './ailments'

export default function Ailment() {
  const { slug } = useParams()
  console.log("slug", slug)
  const ailment = ailments.find((item) => item.slug === slug)
  console.log(ailment)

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
        <Typography component="h1" variant="h1">{ailment.name}</Typography>
        <Typography color="text.secondary" sx={{ mt: 1.5, fontSize: '1.125rem' }}>{ailment.summary}</Typography>
      </Box>

      <Stack component="section" aria-labelledby="remedies-heading" spacing={2}>
        <Typography id="remedies-heading" component="h2" variant="h2">Home remedies</Typography>
        {ailment.remedies.map((remedy) => (
          <Card component="article" variant="outlined" key={remedy.id} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '3fr 2fr' } }}>
            <Stack spacing={2} sx={{ p: { xs: 3, sm: 4, md: 5 } }}>
              <Typography component="h3" variant="h3">{remedy.name}</Typography>
              <Typography>{remedy.summary}</Typography>
              <Typography color="text.secondary">{remedy.note}</Typography>
              <Link href={remedy.source.url} sx={{ alignSelf: 'flex-start', fontWeight: 600 }} underline="hover">
                {remedy.source.name}
              </Link>
            </Stack>
            <Box
              component="img"
              src={remedy.image.src}
              alt={remedy.image.alt}
              width={640}
              height={640}
              sx={{ width: '100%', height: { xs: 220, md: '100%' }, minHeight: 0, objectFit: 'cover', bgcolor: 'primary.dark' }}
            />
          </Card>
        ))}
      </Stack>

      <Box component="aside" aria-labelledby="care-heading" sx={{ bgcolor: '#e9eee4', borderRadius: 2, p: { xs: 3, sm: 4 } }}>
        <Typography id="care-heading" component="h2" variant="h3">When to seek care</Typography>
        <Typography sx={{ my: 1 }}>{ailment.care.guidance}</Typography>
        <Link href={ailment.care.source.url} underline="hover" sx={{ fontWeight: 600 }}>{ailment.care.source.name}</Link>
      </Box>
    </Stack>
  )
}