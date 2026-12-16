import { Box } from '@mui/material'

function isImageIcon(value: string) {
  return /^https?:\/\//i.test(value) || /^\/(?!\/)/.test(value)
}

export default function CatalogIcon({ icon }: { icon?: string }) {
  if (!icon) return null
  if (isImageIcon(icon)) {
    return (
      <Box component="img" src={icon} alt="" loading="lazy" referrerPolicy="no-referrer"
        sx={{ width: '1.2em', height: '1.2em', objectFit: 'contain', verticalAlign: 'middle', mr: 1 }} />
    )
  }
  return <Box component="span" aria-hidden="true" sx={{ mr: 1 }}>{icon}</Box>
}
