import { Autocomplete, TextField } from '@mui/material'
import type { PageLink } from './entry'

/** Lets users select several related pages and identifies each selection by its URL. */
export default function RelatedLinksField({
  label, options, value, onChange,
}: {
  label: string
  options: PageLink[]
  value: PageLink[]
  onChange: (value: PageLink[]) => void
}) {
  return (
    <Autocomplete
      multiple
      filterSelectedOptions
      options={options}
      value={value}
      onChange={(_, links) => onChange(links)}
      getOptionLabel={(option) => option.name}
      getOptionKey={(option) => option.link}
      isOptionEqualToValue={(option, selected) => option.link === selected.link}
      renderInput={(params) => <TextField {...params} label={label} />}
    />
  )
}
