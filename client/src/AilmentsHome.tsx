import { useState } from 'react'
import { Button } from '@mui/material'
import { useNavigate } from 'react-router'
import AddAilmentDialog from './AddAilmentDialog'
import { useCatalog } from './catalog'
import GuideList from './GuideList'

export default function AilmentsHome() {
  const ailments = useCatalog()
  const navigate = useNavigate()
  const [adding, setAdding] = useState(false)

  return (
    <>
      <GuideList
        title="Ailments"
        summary="Explore home remedies and related wellness resources."
        action={<Button variant="contained" onClick={() => setAdding(true)}>Add ailment</Button>}
        guides={ailments.map((ailment) => ({
          name: ailment.name,
          icon: ailment.icon,
          summary: ailment.summary || ailment.aliases.join(', '),
          path: `/ailments/${ailment.slug}`,
        }))}
      />
      {adding && (
        <AddAilmentDialog onClose={() => setAdding(false)} onSave={(slug) => {
          setAdding(false)
          navigate(`/ailments/${slug}`)
        }} />
      )}
    </>
  )
}
