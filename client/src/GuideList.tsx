import { Box, Card, CardActionArea, CardContent, Stack, Typography } from '@mui/material'
import { Link } from 'react-router'
import type { ReactNode } from 'react'
import CatalogIcon from './CatalogIcon'

type GuideListProps = {
  title: string
  summary: string
  action?: ReactNode
  guides: { icon?: string; name: string; path: string; summary: string }[]
}

export default function GuideList({ title, summary, action, guides }: GuideListProps) {
  return (
    <Stack spacing={4}>
      <Box sx={{ borderRadius: 3, bgcolor: '#e9eee4', p: { xs: 3, sm: 5 } }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}
          sx={{ alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between' }}>
          <Typography component="h1" variant="h1">{title}</Typography>
          {action}
        </Stack>
        <Typography color="text.secondary" sx={{ mt: 1, fontSize: '1.125rem' }}>{summary}</Typography>
      </Box>
      <Box component="ul" sx={{
        display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
        gap: 2, listStyle: 'none', p: 0, m: 0,
      }}>
        {guides.map((guide) => (
          <Card component="li" variant="outlined" key={guide.path}>
            <CardActionArea component={Link} to={guide.path} sx={{ height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Stack direction="row" spacing={2} sx={{ alignItems: 'baseline', justifyContent: 'space-between' }}>
                  <Typography component="h2" variant="h3"><CatalogIcon icon={guide.icon} />{guide.name}</Typography>
                  <Typography aria-hidden="true" color="primary.main">→</Typography>
                </Stack>
                {guide.summary && <Typography color="text.secondary" sx={{ mt: 0.75 }}>{guide.summary}</Typography>}
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>
    </Stack>
  )
}
