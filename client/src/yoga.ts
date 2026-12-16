import type { CatalogGuide, Remedy } from './ailments'

export const gasYoga = {
  slug: 'gas',
  name: 'Gas',
  video: 'https://www.youtube.com/watch?v=H--Eo5RHzoY',
}

export const acidityYoga = {
  slug: 'acidity',
  name: 'Acidity',
  video: 'https://www.youtube.com/watch?v=rSwxM0VeEQY',
}

export function yogaRemedy(guide: typeof gasYoga): Remedy {
  const topic = guide.name.toLowerCase()
  return {
    id: `remedy-yoga-${guide.slug}`,
    name: `Yoga for ${topic}`,
    summary: 'Watch',
    inlineSource: true,
    source: { name: `the yoga video for ${topic}`, url: guide.video },
  }
}

export const yogaGuides: CatalogGuide[] = [gasYoga, acidityYoga].map((guide) => ({
  id: `yoga-${guide.slug}`,
  slug: guide.slug,
  name: guide.name,
  aliases: [],
  summary: `Yoga practices for ${guide.name.toLowerCase()}.`,
  remedies: [yogaRemedy(guide)],
}))
