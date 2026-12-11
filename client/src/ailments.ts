type Remedy = {
  id: string
  name: string
  image: { src: string; alt: string }
  summary: string
  note: string
  source: { name: string; url: string }
}

type Ailment = {
  id: string
  slug: string
  name: string
  aliases: string[]
  summary: string
  remedies: Remedy[]
  care: { guidance: string; source: { name: string; url: string } }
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
    ],
    care: {
      guidance: 'Get medical advice if symptoms worsen, do not improve after 10 days, or include shortness of breath or chest pain.',
      source: { name: 'NHS · Common cold', url: 'https://www.nhs.uk/conditions/common-cold/' },
    },
  },
]
