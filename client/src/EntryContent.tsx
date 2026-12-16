import { Box, Link, Stack, Typography } from '@mui/material'
import type { Remedy } from './ailments'

export default function EntryContent({ entry }: { entry: Remedy }) {
  return (
    <>
      {entry.details && <Typography sx={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{entry.details}</Typography>}
      {entry.referenceLinks.length > 0 && (
        <Stack component="ul" spacing={0.5} sx={{ m: 0, pl: 2.5 }}>
          {entry.referenceLinks.map(({ name, link }, index) => (
            <Box component="li" key={`${link}-${index}`}>
              <Link href={link} target="_blank" rel="noopener noreferrer">{name || `Reference ${index + 1}`}</Link>
            </Box>
          ))}
        </Stack>
      )}
    </>
  )
}
