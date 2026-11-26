export interface Partner {
  id: string
  name: string
  area: string
  description: string
  photo: string
  photoHeight: number
}

export const partners: Array<Partner> = [
  {
    id: 'apicoltura-monti',
    name: 'Apicoltura dei Monti',
    area: 'Vallarsa (TN)',
    description: 'Miele di montagna e prodotti dell\'alveare da apiari di alta quota.',
    photo: '/resources/nature/miele',
    photoHeight: 655,
  },
  {
    id: 'caseificio-valle',
    name: 'Caseificio della Valle',
    area: 'Lessinia (VR)',
    description: 'Formaggi di malga a latte crudo, stagionati secondo tradizione.',
    photo: '/resources/nature/formaggio',
    photoHeight: 655,
  },
  {
    id: 'frantoio-garda',
    name: 'Frantoio del Garda',
    area: 'Alto Garda (TN)',
    description: 'Olio extravergine d\'oliva da olive del lago, spremitura a freddo.',
    photo: '/resources/nature/olio',
    photoHeight: 670,
  },
  {
    id: 'orto-brenta',
    name: 'Orto sul Brenta',
    area: 'Valsugana (TN)',
    description: 'Conserve e sott\'oli da ortaggi di stagione, filiera corta.',
    photo: '/resources/nature/verdure',
    photoHeight: 675,
  },
]
