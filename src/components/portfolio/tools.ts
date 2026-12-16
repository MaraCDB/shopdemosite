export interface Tool {
  href: string
  title: string
  description: string
  image: string
}

const kokiwordLearnDefaultUrl = 'https://lab.maramelchiori.it/kokiword-learn/'

export const tools: Tool[] = [
  {
    href: 'https://lab.maramelchiori.it/studiomagico/',
    title: 'Studio Magico',
    description: 'Biglietti, inviti e disegni da colorare per bambini da 3 a 7 anni. Lavori in corso.',
    image: '/resources/studiomagico.webp',
  },
  {
    href: import.meta.env.VITE_KOKIWORD_LEARN_URL || kokiwordLearnDefaultUrl,
    title: 'KoKiWord Learn',
    description: 'Impara le lingue divertendoti! Per bambini da 2 a 6 anni.',
    image: '/resources/kokiword-learn.webp',
  },
]
