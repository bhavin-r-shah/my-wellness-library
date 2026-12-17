import { Box, Link, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router'
import type { PageLink } from './entry'

/** Lists links to related pages when at least one link is available. */
export default function RelatedLinks({ title, links }: { title: string; links?: PageLink[] }) {
  if (!links?.length) return null

  return (
    <Stack component="section" aria-label={title} spacing={0.5}>
      <Typography component="h2" sx={{ fontWeight: 650 }}>{title}</Typography>
      <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
        {links.map(({ link, name }) => (
          <li key={link}><Link component={RouterLink} to={link}>{name}</Link></li>
        ))}
      </Box>
    </Stack>
  )
}
