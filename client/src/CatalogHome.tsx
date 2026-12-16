import { useState } from 'react'
import { Button } from '@mui/material'
import { useNavigate } from 'react-router'
import AddGuideDialog from './AddGuideDialog'
import type { CatalogGuide } from './ailments'
import { catalogLabels, useCatalog, useYogaCatalog } from './catalog'
import type { CatalogSection } from './catalog'
import GuideList from './GuideList'

export function AilmentsHome() {
  return (
    <CatalogHome
      section="ailments"
      title="Ailments"
      summary="Explore home remedies and related wellness resources."
      guides={useCatalog()}
    />
  )
}

export function YogaHome() {
  return (
    <CatalogHome
      section="yoga"
      title="Yoga & Wellness"
      summary="Browse yoga practices by topic."
      guides={useYogaCatalog()}
    />
  )
}

function CatalogHome({
  section, title, summary, guides,
}: {
  section: CatalogSection
  title: string
  summary: string
  guides: CatalogGuide[]
}) {
  const navigate = useNavigate()
  const [adding, setAdding] = useState(false)

  return (
    <>
      <GuideList
        title={title}
        summary={summary}
        action={<Button variant="contained" onClick={() => setAdding(true)}>Add {catalogLabels[section].guide}</Button>}
        guides={guides.map((guide) => ({
          name: guide.name,
          icon: guide.icon,
          summary: guide.summary || guide.aliases.join(', '),
          path: `/${section}/${guide.slug}`,
        }))}
      />
      {adding && (
        <AddGuideDialog section={section} onClose={() => setAdding(false)} onSave={(slug) => {
          setAdding(false)
          navigate(`/${section}/${slug}`)
        }} />
      )}
    </>
  )
}
