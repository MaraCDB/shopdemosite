export interface Tool {
  href: string
  title: string
  description: string
  image: string
}

const kokiwordLearnDefaultUrl = 'https://lab.maramelchiori.it/kokiword-learn/'

export const tools: Tool[] = [
  {
    href: import.meta.env.VITE_KOKIWORD_LEARN_URL || kokiwordLearnDefaultUrl,
    title: 'KoKiWord Learn',
    description: 'Un gioco per imparare le parole giocando: apri la valigia e scopri il parco.',
    image: '/resources/kokiword-learn.webp',
  },
]
