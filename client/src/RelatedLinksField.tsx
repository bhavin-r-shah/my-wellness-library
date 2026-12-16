import { Autocomplete, TextField } from '@mui/material'
import type { YogaPracticeLink } from './ailments'

export default function RelatedLinksField({
  label, options, value, onChange,
}: {
  label: string
  options: YogaPracticeLink[]
  value: YogaPracticeLink[]
  onChange: (value: YogaPracticeLink[]) => void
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
