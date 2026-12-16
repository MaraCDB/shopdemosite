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
    description: 'Impara le lingue divertendoti! Per bambini da 2 a 6 anni.',
    image: '/resources/kokiword-learn.webp',
  },
]
