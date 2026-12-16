import { useState } from 'react'
import { Button } from '@mui/material'
import { useNavigate } from 'react-router'
import AddAilmentDialog from './AddAilmentDialog'
import { savePractice, useCatalog, useYogaCatalog } from './catalog'
import GuideList from './GuideList'
import RemedyDialog from './RemedyDialog'

export function AilmentsHome() {
  const ailments = useCatalog()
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

export function YogaHome() {
  const practices = useYogaCatalog()
  const ailments = useCatalog()
  const navigate = useNavigate()
  const [adding, setAdding] = useState(false)

  return (
    <>
      <GuideList
        title="Yoga & Wellness"
        action={<Button variant="contained" onClick={() => setAdding(true)}>Add yoga practice</Button>}
        guides={practices.map((practice) => ({
          name: practice.name,
          icon: practice.icon,
          path: `/yoga/${practice.id}`,
        }))}
      />
      {adding && (
        <RemedyDialog kind="yoga practice" ailments={ailments.map(({ name, slug }) => ({ name, link: `/ailments/${slug}` }))}
          onClose={() => setAdding(false)} onSave={(practice) => {
            if (practice) {
              savePractice(practice.id, practice)
              navigate(`/yoga/${practice.id}`)
            }
          }} />
      )}
    </>
  )
}
