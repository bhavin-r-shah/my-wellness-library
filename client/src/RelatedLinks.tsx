import { Box, Link, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router'
import type { YogaPracticeLink } from './ailments'

export default function RelatedLinks({ title, links }: { title: string; links?: YogaPracticeLink[] }) {
  if (!links?.length) return null

  return (
    <Stack component="section" aria-label={title} spacing={0.5}>
      <Typography component="h4" sx={{ fontWeight: 650 }}>{title}</Typography>
      <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
        {links.map(({ link, name }) => (
          <li key={link}><Link component={RouterLink} to={link}>{name}</Link></li>
        ))}
      </Box>
    </Stack>
  )
}
