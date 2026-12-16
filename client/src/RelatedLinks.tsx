import { Box, Link, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router'
import type { YogaPracticeLink } from './ailments'

export default function RelatedLinks({ title, links, heading = 'h4' }: { title: string; links?: YogaPracticeLink[]; heading?: 'h2' | 'h4' }) {
  if (!links?.length) return null

  return (
    <Stack component="section" aria-label={title} spacing={0.5}>
      <Typography component={heading} sx={{ fontWeight: 650 }}>{title}</Typography>
      <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
        {links.map(({ link, name }) => (
          <li key={link}><Link component={RouterLink} to={link}>{name}</Link></li>
        ))}
      </Box>
    </Stack>
  )
}
