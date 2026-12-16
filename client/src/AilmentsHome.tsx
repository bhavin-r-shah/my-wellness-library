import { ailments } from './ailments'
import GuideList from './GuideList'

export default function AilmentsHome() {
  return (
    <GuideList
      title="Ailments"
      summary="Explore home remedies and related wellness resources."
      guides={ailments.map((ailment) => ({
        name: ailment.name,
        summary: ailment.summary,
        path: `/ailments/${ailment.slug}`,
      }))}
    />
  )
}
