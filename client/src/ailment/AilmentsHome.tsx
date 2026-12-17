import { useState } from 'react'
import { Button } from '@mui/material'
import { useNavigate } from 'react-router'
import GuideList from '../shared/GuideList'
import AddAilmentDialog from './AddAilmentDialog'
import { useAilments } from './ailmentData'

/** Lists available ailments and opens the form for adding one. */
export function AilmentsHome() {
  const ailments = useAilments()
  const navigate = useNavigate()
  const [adding, setAdding] = useState(false)

  return (
    <>
      <GuideList
        title="Ailments"
        action={<Button variant="contained" onClick={() => setAdding(true)}>Add ailment</Button>}
        guides={ailments.map((ailment) => ({
          name: ailment.name,
          summary: ailment.otherCommonNames.join(', '),
          path: `/ailments/${ailment.slug}`,
        }))}
      />
      {adding && <AddAilmentDialog onClose={() => setAdding(false)} onSave={(slug) => {
        setAdding(false)
        navigate(`/ailments/${slug}`)
      }} />}
    </>
  )
}
