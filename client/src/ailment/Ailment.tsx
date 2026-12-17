import { useEffect, useState } from 'react'
import { Alert, Box, Card, CardActionArea, Stack, Tab, Tabs, Typography } from '@mui/material'
import { Link, useParams } from 'react-router'
import type { Ailment as AilmentRecord } from './ailment'
import { useAilments } from './ailmentData'
import RemedyList from './RemedyList'

/** Loads the ailment for the current URL and sets the page title. */
export default function Ailment() {
  const { slug } = useParams()
  const ailment = useAilments().find((item) => item.slug === slug)
  const title = ailment ? `${ailment.name} | My Wellness Library` : 'My Wellness Library'

  useEffect(() => {
    document.title = title
  }, [title])

  if (!ailment) {
    return <Alert severity="info">Choose an ailment from the menu to see its remedies.</Alert>
  }

  return <AilmentDetails key={ailment.id} ailment={ailment} />
}

/** Shows the ailment’s remedies and offers a Yoga Practices tab when practices are linked. */
function AilmentDetails({ ailment }: { ailment: AilmentRecord }) {
  const [selectedTab, setSelectedTab] = useState<'remedies' | 'yoga'>('remedies')
  const hasYoga = ailment.yogaPractices.length > 0
  // Return to Home Remedies if the last linked practice is deleted while this page is open.
  const tab = hasYoga ? selectedTab : 'remedies'

  return (
    <Stack spacing={3}>
      <Box>
        <Typography component="h1" variant="h1">{ailment.name}</Typography>
        {ailment.otherCommonNames.length > 0 && (
          <Typography color="text.secondary" sx={{ mt: 1 }}>Also known as {ailment.otherCommonNames.join(', ')}</Typography>
        )}
      </Box>

      <Tabs value={tab} onChange={(_, next: 'remedies' | 'yoga') => setSelectedTab(next)}
        aria-label="Ailment content" sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tab id="home-remedies-tab" aria-controls="home-remedies-panel" value="remedies" label="Home Remedies" />
        {hasYoga && <Tab id="yoga-practices-tab" aria-controls="yoga-practices-panel" value="yoga" label="Yoga Practices" />}
      </Tabs>
      <Box role="tabpanel" id="home-remedies-panel" aria-labelledby="home-remedies-tab" hidden={tab !== 'remedies'}>
        {tab === 'remedies' && <RemedyList ailment={ailment} />}
      </Box>
      {hasYoga && (
        <Box role="tabpanel" id="yoga-practices-panel" aria-labelledby="yoga-practices-tab" hidden={tab !== 'yoga'}>
          <Stack spacing={2}>
            {ailment.yogaPractices.map(({ name, link }) => (
              <Card component="article" variant="outlined" key={link}>
                <CardActionArea component={Link} to={link} sx={{ p: { xs: 3, sm: 4 } }}>
                  <Typography component="h2" variant="h3">{name}</Typography>
                </CardActionArea>
              </Card>
            ))}
          </Stack>
        </Box>
      )}
    </Stack>
  )
}
