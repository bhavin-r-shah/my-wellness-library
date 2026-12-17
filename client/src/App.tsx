import { useState } from 'react'
import type { MouseEvent } from 'react'
import {
  Box, Button, Container, Link, Menu, MenuItem, Stack, Typography,
} from '@mui/material'
import { Outlet, Link as RouterLink } from 'react-router'
import { useAilments } from './ailment/ailmentData'

/** Renders the site navigation and opens the menu of available ailments. */
function Header() {
  const ailments = useAilments()
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null)
  const open = Boolean(menuAnchor)
  /** Closes the ailments menu by clearing its anchor. */
  const closeMenu = () => setMenuAnchor(null)

  /** Opens the ailments menu at the button that triggered it. */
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
              <MenuItem component={RouterLink} to="/ailments" onClick={closeMenu}>All ailments</MenuItem>
              {ailments.map((ailment) => (
                <MenuItem key={ailment.id} component={RouterLink} to={`/ailments/${ailment.slug}`} onClick={closeMenu}>
                  {ailment.name}
                </MenuItem>
              ))}
            </Menu>
            <Button component={RouterLink} to="/yoga">Yoga &amp; Wellness</Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}

/** Wraps the current route with the shared navigation and disclaimer footer. */
export default function App() {
  return (
    <Stack sx={{ minHeight: '100dvh' }}>
      <Header />
      <Container component="main" maxWidth="md" sx={{ flex: 1, pt: { xs: 4, md: 7 }, pb: { xs: 5, md: 8 } }}>
        <Outlet />
      </Container>
      <Box component="footer" sx={{ bgcolor: 'background.paper', borderTop: 1, borderColor: 'divider' }}>
        <Container maxWidth="md" sx={{ py: 3 }}>
          <Typography variant="body2" color="text.secondary">
            For personal reference only. For medical advice, diagnosis, or treatment, speak with a qualified healthcare professional.{' '}
            <Link href="https://github.com/bhavin-r-shah/my-wellness-library/blob/main/DISCLAIMER.md"
              target="_blank" rel="noopener noreferrer">Full disclaimer</Link>
          </Typography>
        </Container>
      </Box>
    </Stack>
  )
}
 