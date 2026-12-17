import { useState } from 'react'
import { Button } from '@mui/material'
import { useNavigate } from 'react-router'
import GuideList from '../shared/GuideList'
import YogaPracticeDialog from './YogaPracticeDialog'
import { savePractice, useYogaPractices } from './yogaData'

/** Lists available yoga practices and opens the form for adding one. */
export function YogaHome() {
  const practices = useYogaPractices()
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
        <YogaPracticeDialog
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
