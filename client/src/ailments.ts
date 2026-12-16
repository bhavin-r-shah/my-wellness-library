import { acidityYoga, gasYoga } from './yoga'

export type Remedy = {
  id: string
  name: string
  icon?: string
  image?: { src: string; alt: string }
  summary: string
  note?: string
  source?: { name: string; url: string }
  inlineSource?: boolean
  yogaSlug?: string
}

export type Ailment = {
  id: string
  slug: string
  name: string
  icon?: string
  aliases: string[]
  summary: string
  remedies: Remedy[]
  yogaSlug?: string
  care?: { guidance: string; source: { name: string; url: string } }
}

function yogaRemedy(guide: typeof gasYoga): Remedy {
  const topic = guide.name.toLowerCase()
  return {
    id: `remedy-yoga-${guide.slug}`,
    name: `Yoga for ${topic}`,
    summary: 'Watch',
    inlineSource: true,
    source: { name: `the yoga video for ${topic}`, url: guide.video },
    yogaSlug: guide.slug,
  }
}

export const ailments: Ailment[] = [
  {
    id: 'ailment-toothache',
    slug: 'toothache',
    name: 'Toothache',
    aliases: ['tooth ache', 'tooth pain', 'dental pain'],
    summary: 'A guide to temporary comfort while you arrange dental care.',
    remedies: [
      {
        id: 'remedy-clove',
        name: 'Clove',
        image: { src: '/images/clove.webp', alt: 'Whole dried cloves in a small ceramic dish' },
        summary: 'Clove contains eugenol, a substance with a numbing effect. Clove oil has traditionally been used for short-term relief of toothache.',
        note: 'Ask a pharmacist or dentist before using a clove oil product. Concentrated clove oil can irritate the gums, and the cause of the pain may need dental treatment.',
        source: {
          name: 'European Medicines Agency · Clove oil',
          url: 'https://www.ema.europa.eu/en/medicines/herbal/caryophylli-floris-aetheroleum',
        },
      },
    ],
    care: {
      guidance: 'See a dentist if the pain lasts more than two days, or if you have a fever, pain when biting, or a swollen cheek or jaw. Get emergency help if swelling makes it difficult to breathe, swallow, or speak.',
      source: { name: 'NHS · Toothache', url: 'https://www.nhs.uk/symptoms/toothache/' },
    },
  },
  {
    id: 'ailment-cold',
    slug: 'cold',
    name: 'Common cold',
    aliases: ['cold', 'head cold'],
    summary: 'A warm drink can be a simple source of comfort while a cold runs its course.',
    remedies: [
      {
        id: 'remedy-ginger-lemon-tea',
        name: 'Ginger-lemon tea',
        image: { src: '/images/ginger-tea.webp', alt: 'A cup of ginger tea with a slice of lemon' },
        summary: 'Warm ginger-lemon tea can help you keep up with fluids and may soothe a scratchy throat. Think of it as a comfort drink while you recover.',
        note: 'Steep a few slices of fresh ginger in hot water, add a squeeze of lemon, and let it cool to a comfortable drinking temperature.',
        source: {
          name: 'NHS · Common cold self-care',
          url: 'https://www.nhs.uk/conditions/common-cold/',
        },
      },
      {
        id: 'remedy-bajra-rabra',
        name: 'Bajra Rabra',
        summary: 'For the recipe and preparation, watch',
        inlineSource: true,
        source: { name: 'the Bajra Rabra recipe video', url: 'https://www.youtube.com/watch?v=h0-XWVXMvBU' },
      },
    ],
    care: {
      guidance: 'Get medical advice if symptoms worsen, do not improve after 10 days, or include shortness of breath or chest pain.',
      source: { name: 'NHS · Common cold', url: 'https://www.nhs.uk/conditions/common-cold/' },
    },
  },
  {
    id: 'ailment-stomach-gas',
    slug: 'stomach-gas',
    name: 'Stomach Gas',
    aliases: ['gas'],
    summary: 'Browse the traditional hing and kadha remedies and find the related yoga video.',
    yogaSlug: gasYoga.slug,
    remedies: [
      {
        id: 'remedy-hing',
        name: 'Hing paste',
        summary: 'Applying hing (asafoetida) paste to the navel is a traditional practice. Its effectiveness for stomach gas is unverified.',
      },
      {
        id: 'remedy-gas-kadha',
        name: 'Kadha for stomach gas',
        summary: 'For the preparation, watch',
        inlineSource: true,
        source: { name: 'the stomach gas kadha video', url: 'https://www.youtube.com/shorts/IYEE3lKosW4' },
      },
      {
        id: 'remedy-rising-gas-kadha',
        name: 'Kadha for gas coming up the stomach',
        summary: 'For the preparation, watch',
        inlineSource: true,
        source: { name: 'the kadha video for gas coming up the stomach', url: 'https://www.youtube.com/shorts/XHpZ1oMKC0Q' },
      },
      yogaRemedy(gasYoga),
    ],
  },
  {
    id: 'ailment-acidity',
    slug: 'acidity',
    name: 'Acidity',
    aliases: [],
    summary: 'Browse two remedy videos and find the related yoga video.',
    yogaSlug: acidityYoga.slug,
    remedies: [
      {
        id: 'remedy-acidity-short',
        name: 'Acidity remedy 1',
        summary: 'Watch',
        inlineSource: true,
        source: { name: 'the first acidity remedy video', url: 'https://www.youtube.com/shorts/UAGLEP7rU8s' },
      },
      {
        id: 'remedy-acidity-video',
        name: 'Acidity remedy 2',
        summary: 'Watch',
        inlineSource: true,
        source: { name: 'the second acidity remedy video', url: 'https://www.youtube.com/watch?v=VSHsA8smEzI' },
      },
      yogaRemedy(acidityYoga),
    ],
  },
]
