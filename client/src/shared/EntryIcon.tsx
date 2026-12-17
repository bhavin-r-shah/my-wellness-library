import { Box } from '@mui/material'
import { isImageSource } from './media'

/** Renders an optional image or emoji beside an entry name. */
export default function EntryIcon({ icon }: { icon?: string }) {
  if (!icon) return null
  if (isImageSource(icon)) {
    return (
      <Box component="img" src={icon} alt="" loading="lazy" referrerPolicy="no-referrer"
        sx={{ width: '1.2em', height: '1.2em', objectFit: 'contain', verticalAlign: 'middle', mr: 1 }} />
    )
  }
  return <Box component="span" aria-hidden="true" sx={{ mr: 1 }}>{icon}</Box>
}
