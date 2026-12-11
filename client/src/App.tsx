import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import {
  Alert, Box, Button, Card, Container, Link, Menu, MenuItem, Stack, Typography,
} from '@mui/material'
import { Link as RouterLink, Navigate, Route, Routes, useParams } from 'react-router'
import { ailments } from './ailments'

function Header() {
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null)
  const open = Boolean(menuAnchor)
  const closeMenu = () => setMenuAnchor(null)

  function openMenu(event: MouseEvent<HTMLButtonElement>) {
    setMenuAnchor(event.currentTarget)
  }

  return (
    <Box component="header" sx={{ bgcolor: 'background.paper', borderBottom: 1, borderColor: 'divider' }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1}
          sx={{
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            py: { xs: 1.5, sm: 2 },
          }}
        >
          <Link component={RouterLink} to="/" underline="none" sx={{ color: 'primary.main', fontFamily: 'Georgia, serif', fontSize: '1.35rem', fontWeight: 700 }}>
            My Wellness Library
          </Link>
          <Stack component="nav" aria-label="Main navigation" direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Button
              id="ailments-button"
              aria-haspopup="menu"
              aria-expanded={open}
              aria-controls={open ? 'ailments-menu' : undefined}
              onClick={openMenu}
              endIcon={<Box component="span" aria-hidden="true" sx={{ fontSize: '0.9rem' }}>⌄</Box>}
            >
              Ailments
            </Button>
            <Menu
              id="ailments-menu"
              anchorEl={menuAnchor}
              open={open}
              onClose={closeMenu}
              slotProps={{ list: { 'aria-labelledby': 'ailments-button' } }}
            >
              {ailments.map((ailment) => (
                <MenuItem key={ailment.id} component={RouterLink} to={`/ailments/${ailment.slug}`} onClick={closeMenu}>
                  {ailment.name}
                </MenuItem>
              ))}
            </Menu>
            <Button disabled>Yoga &amp; Wellness</Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}

function AilmentPage() {
  const { slug } = useParams()
  const ailment = ailments.find((item) => item.slug === slug)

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

export default function App() {
  return (
    <>
      <Header />
      <Container component="main" maxWidth="md" sx={{ pt: { xs: 4, md: 7 }, pb: { xs: 5, md: 8 } }}>
        <Routes>
          <Route path="/" element={<Navigate to="/ailments/toothache" replace />} />
          <Route path="/ailments/:slug" element={<AilmentPage />} />
          <Route path="*" element={<Navigate to="/ailments/toothache" replace />} />
        </Routes>
      </Container>
    </>
  )
}
