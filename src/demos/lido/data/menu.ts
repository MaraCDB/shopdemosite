export type MenuItem = { name: string; description?: string; price: number }

export type MenuCategory = {
  id: string
  title: string
  groups: { title: string; items: MenuItem[] }[]
}

const spaghettiWithClams: MenuItem = {
  name: 'Spaghetti alle vongole',
  description: 'vongole veraci, prezzemolo, olio del Salento',
  price: 16,
}

const friedAnchovyCone: MenuItem = {
  name: 'Frittura di paranza',
  description: 'nel cono, con limone',
  price: 14,
}

const maredolceSalad: MenuItem = {
  name: 'Insalata Maredolce',
  description: 'pomodori, tonno, olive, cipolla rossa',
  price: 11,
}

const maredolceSpritz: MenuItem = {
  name: 'Spritz Maredolce',
  description: 'con arancia e olive',
  price: 7,
}

/** Full menu of the Lido Maredolce demo, grouped by moment of the day. */
export const lidoMenu: MenuCategory[] = [
  {
    id: 'colazione',
    title: 'Colazione',
    groups: [
      {
        title: 'Cornetti e dolci',
        items: [
          { name: 'Cornetto vuoto', price: 1.5 },
          { name: 'Cornetto alla crema', price: 1.8 },
          { name: 'Pasticciotto leccese', description: 'crema pasticcera, pasta frolla', price: 2 },
          { name: 'Yogurt con frutta e miele', price: 4.5 },
        ],
      },
      {
        title: 'Bevande',
        items: [
          { name: 'Cappuccino', price: 1.8 },
          { name: 'Caffè leccese', description: 'ghiaccio e latte di mandorla', price: 2.5 },
          { name: "Spremuta d'arancia", price: 4 },
        ],
      },
    ],
  },
  {
    id: 'pranzo',
    title: 'Pranzo',
    groups: [
      {
        title: 'Primi',
        items: [
          spaghettiWithClams,
          { name: 'Orecchiette alle cime di rapa', description: 'acciuga, pangrattato tostato', price: 12 },
          { name: 'Linguine allo scoglio', description: 'cozze, vongole, gamberi, pomodorini', price: 18 },
        ],
      },
      {
        title: 'Secondi di mare',
        items: [
          friedAnchovyCone,
          { name: 'Frittura mista', description: 'calamari, gamberi e verdure', price: 18 },
          { name: 'Grigliata di pesce', description: 'pescato del giorno, contorno di stagione', price: 24 },
          { name: 'Polpo alla griglia', description: 'crema di patate e olive', price: 17 },
        ],
      },
      {
        title: 'Insalate e friselle',
        items: [
          maredolceSalad,
          { name: 'Frisella con pomodoro', description: 'origano, olio extravergine', price: 8 },
          { name: 'Frisella con tonno e rucola', price: 10 },
        ],
      },
    ],
  },
  {
    id: 'bar',
    title: 'Bar',
    groups: [
      {
        title: 'Caffetteria',
        items: [
          { name: 'Caffè', price: 1.2 },
          { name: 'Caffè in ghiaccio', price: 2 },
          { name: 'Tè freddo', price: 3 },
        ],
      },
      {
        title: 'Cocktail',
        items: [
          maredolceSpritz,
          { name: 'Mojito', price: 8 },
          { name: 'Negroni', price: 8 },
          { name: 'Gin tonic', price: 8 },
        ],
      },
      {
        title: 'Analcolici',
        items: [
          { name: 'Limonata fresca', price: 4 },
          { name: 'Frullato di frutta', price: 5 },
          { name: 'Virgin mojito', price: 6 },
        ],
      },
    ],
  },
  {
    id: 'aperitivo',
    title: 'Aperitivo',
    groups: [
      {
        title: 'Venerdì e sabato dalle 18:30',
        items: [
          { name: 'Tagliere del Salento', description: 'salumi, formaggi e taralli', price: 14 },
          { name: 'Fritto di mare in cono', description: 'da dividere', price: 10 },
          { name: 'Bruschette miste', price: 7 },
        ],
      },
    ],
  },
]

/** The four dishes and drinks shown on the home page, references to items of the full menu. */
export const menuHighlights: MenuItem[] = [spaghettiWithClams, friedAnchovyCone, maredolceSalad, maredolceSpritz]

export const allergenNote =
  "Per allergie e intolleranze chiedi al personale: l'elenco degli allergeni è disponibile in sala e al bar."

/** Formats a menu price in euro, with two decimals only when needed. */
export function formatMenuPrice(price: number): string {
  return Number.isInteger(price) ? `€ ${price}` : `€ ${price.toFixed(2).replace('.', ',')}`
}
