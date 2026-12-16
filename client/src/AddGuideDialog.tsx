import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography,
} from '@mui/material'
import type { YogaPracticeLink } from './ailments'
import { addCatalogGuide, catalogLabels, useYogaCatalog } from './catalog'
import type { CatalogSection } from './catalog'
import RemedyFields from './RemedyFields'
import RelatedLinksField from './RelatedLinksField'
import { remedyFields, toRemedy, validReference } from './remedyForm'

function newRemedy() {
  return { id: crypto.randomUUID(), fields: remedyFields() }
}

export default function AddGuideDialog({
  section, onClose, onSave,
}: {
  section: CatalogSection
  onClose: () => void
  onSave: (slug: string) => void
}) {
  const { guide, entry, entries } = catalogLabels[section]
  const guideLabel = guide[0].toUpperCase() + guide.slice(1)
  const entryLabel = entry[0].toUpperCase() + entry.slice(1)
  const entriesLabel = entries[0].toUpperCase() + entries.slice(1)
  const [name, setName] = useState('')
  const [icon, setIcon] = useState('')
  const [aliases, setAliases] = useState('')
  const [relatedYogaPractices, setRelatedYogaPractices] = useState<YogaPracticeLink[]>([])
  const yogaPractices = useYogaCatalog().flatMap((guide) => guide.remedies.map((practice) => ({
    name: practice.name,
    link: `/yoga/${guide.slug}#${practice.id}`,
  })))
  const [remedies, setRemedies] = useState(() => [newRemedy()])
  const [error, setError] = useState('')

  function submit(event: FormEvent) {
    event.preventDefault()
    if (!name.trim() || remedies.some(({ fields }) => !fields.title.trim() || !validReference(fields.referenceLink))) {
      setError(`Enter the ${guide} name and each ${entry} title. Reference links must be HTTP or HTTPS URLs.`)
      return
    }

    let slug: string
    try {
      slug = addCatalogGuide(section, {
        name: name.trim(),
        icon: icon.trim(),
        aliases: [...new Set(aliases.split(/[,\n]/).map((alias) => alias.trim()).filter(Boolean))],
        relatedYogaPractices: relatedYogaPractices.length ? relatedYogaPractices : undefined,
        remedies: remedies.map(({ id, fields }) => toRemedy(fields, id)),
      })
    } catch {
      setError(`Your browser could not save this ${guide}.`)
      return
    }
    onSave(slug)
  }

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm" aria-labelledby="add-guide-title"
      slotProps={{ paper: { component: 'form', onSubmit: submit } }}>
      <DialogTitle id="add-guide-title">Add {guide}</DialogTitle>
      <DialogContent dividers>
        <Stack spacing={3}>
          <TextField label={`${guideLabel} name`} required autoFocus value={name} onChange={(event) => setName(event.target.value)} />
          <TextField label={`${guideLabel} icon`} value={icon} helperText="Use an emoji or an image URL."
            onChange={(event) => setIcon(event.target.value)} />
          <TextField label="Other common names" value={aliases} helperText="Separate names with commas."
            onChange={(event) => setAliases(event.target.value)} />
          {section === 'ailments' && (
            <RelatedLinksField label="Related yoga practices" options={yogaPractices}
              value={relatedYogaPractices} onChange={setRelatedYogaPractices} />
          )}
          <Stack component="section" spacing={2} aria-labelledby="add-entries-heading">
            <Typography id="add-entries-heading" component="h3" variant="h3">{entriesLabel}</Typography>
            {remedies.map(({ id, fields }, index) => (
              <Box key={id} component="fieldset" sx={{ minWidth: 0, m: 0, p: 2, border: 1, borderRadius: 2, borderColor: 'divider' }}>
                <Typography component="legend" sx={{ px: 1 }}>{entryLabel} {index + 1}</Typography>
                <RemedyFields value={fields} showRelatedAilments={section === 'yoga'} onChange={(nextFields) => {
                  setRemedies((current) => current.map((item) => item.id === id ? { id, fields: nextFields } : item))
                }} />
                <Button type="button" color="error" aria-label={`Remove ${entry} ${index + 1}`} sx={{ mt: 1 }}
                  onClick={() => setRemedies((current) => current.filter((item) => item.id !== id))}>
                  Remove {entry}
                </Button>
              </Box>
            ))}
            <Button type="button" variant="outlined" sx={{ alignSelf: 'start' }}
              onClick={() => {
                const remedy = newRemedy()
                setRemedies((current) => [...current, remedy])
              }}>
              Add {entry}
            </Button>
          </Stack>
          {error && <Alert severity="error">{error}</Alert>}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button type="button" onClick={onClose}>Cancel</Button>
        <Button type="submit" variant="contained">Save {guide}</Button>
      </DialogActions>
    </Dialog>
  )
}
