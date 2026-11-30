import type { PhotoName } from './photos'

export type Teacher = { name: string; rank: string; role: string; credentials: string; photo: PhotoName }

export const TEACHERS: Teacher[] = [
  {
    name: 'Maestro Giorgio Valenti',
    rank: '6° dan',
    role: 'Fondatore e direttore tecnico',
    credentials: 'Pratica il karate da oltre trent’anni. Tecnico federale e giudice di gara regionale.',
    photo: 'istruttore',
  },
  {
    name: 'Maestro Paolo Ferretti',
    rank: '4° dan',
    role: 'Istruttore',
    credentials: 'Segue il corso ragazzi e prepara agli esami di cintura. Diplomato istruttore di base.',
    photo: 'istruttore2',
  },
  {
    name: 'Maestra Elena Marchetti',
    rank: '3° dan',
    role: 'Istruttrice',
    credentials: 'Guida il corso bambini. Educatrice sportiva con formazione in didattica per l’infanzia.',
    photo: 'istruttrice',
  },
]
