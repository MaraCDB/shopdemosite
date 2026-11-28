import { Accessibility, Car, CupSoda, DoorClosed, LifeBuoy, ShowerHead, Umbrella, Wifi } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type BeachService = { icon: LucideIcon; title: string; text: string }

export const beachServices: BeachService[] = [
  { icon: Umbrella, title: 'Ombrelloni e lettini', text: 'Sei file di ombrelloni con lettini sempre puliti e sistemati ogni mattina.' },
  { icon: ShowerHead, title: 'Docce calde', text: 'Docce con acqua calda, incluse nel prezzo, vicino all’ingresso della spiaggia.' },
  { icon: DoorClosed, title: 'Cabine', text: 'Cabine per cambiarsi e lasciare le tue cose al riparo dal sole.' },
  { icon: LifeBuoy, title: 'Bagnino', text: 'Il bagnino è in servizio tutti i giorni dalle 9:00 alle 19:00.' },
  { icon: Wifi, title: 'Wi-Fi gratuito', text: 'Connessione libera su tutta la spiaggia e nell’area del bar.' },
  { icon: CupSoda, title: 'Bar all’ombrellone', text: 'Ordini dal tuo posto e ti portiamo caffè, bibite e gelati.' },
  { icon: Car, title: 'Parcheggio', text: 'Parcheggio per i clienti a pochi passi dal lido.' },
  { icon: Accessibility, title: 'Accesso per carrozzine', text: 'Passerella fino alla battigia e servizi accessibili.' },
]

export const beachRules: string[] = [
  'Gli ombrelloni si liberano entro le 19:00.',
  'Cani di piccola taglia ammessi, al guinzaglio e solo nelle ultime file.',
  'Musica e giochi di palla con rispetto per chi è vicino.',
  'Vetro e fuochi non sono ammessi in spiaggia.',
  'Rifiuti negli appositi contenitori: aiutaci a tenere pulito il mare.',
]
