import type { IsoDate } from '../lido/booking/season'
import type { Course, DojoContent, Post } from './content'
import { addDays } from './dates'
import type { PhotoName } from './photos'
import { seasonOf } from './season'

export const SAMPLE_COURSES: Course[] = [
  {
    id: 'bambini',
    name: 'Bambini',
    ageRange: '6–10',
    lessons: [
      { day: 'mon', start: '17:00', end: '18:00' },
      { day: 'thu', start: '17:00', end: '18:00' },
    ],
  },
  {
    id: 'ragazzi',
    name: 'Ragazzi',
    ageRange: '11–15',
    lessons: [
      { day: 'mon', start: '18:00', end: '19:15' },
      { day: 'thu', start: '18:00', end: '19:15' },
    ],
  },
  {
    id: 'adulti',
    name: 'Adulti',
    ageRange: 'dai 16 anni',
    lessons: [
      { day: 'tue', start: '19:30', end: '21:00' },
      { day: 'fri', start: '19:30', end: '21:00' },
      { day: 'sat', start: '10:00', end: '11:30' },
    ],
  },
]

export const SAMPLE_POSTS: readonly { id: string; photo: PhotoName; alt: string; text: string; daysAgo: number }[] = [
  {
    id: 'cinture',
    photo: 'cinture',
    alt: 'Cinture di diversi colori allineate',
    text: 'Nuove cinture per chi ha superato l’esame. Complimenti a tutti!',
    daysAgo: 1,
  },
  {
    id: 'bambini-saluto',
    photo: 'bambini-saluto',
    alt: 'Un bambino in kimono saluta con un inchino',
    text: 'Il saluto è il primo gesto che impariamo: rispetto per il maestro e per i compagni.',
    daysAgo: 4,
  },
  {
    id: 'kata-adulto',
    photo: 'kata-adulto',
    alt: 'Un praticante adulto esegue un kata',
    text: 'Allenamento del kata nel corso adulti: precisione, respiro e concentrazione.',
    daysAgo: 9,
  },
  {
    id: 'maestri',
    photo: 'maestri',
    alt: 'I maestri del dojo posano insieme',
    text: 'I nostri maestri vi aspettano in palestra per una lezione di prova gratuita.',
    daysAgo: 15,
  },
]

const SAMPLE_ANNOUNCEMENT_TEXT = 'Esami di cintura in palestra: portate il kimono pulito e arrivate dieci minuti prima.'

/** Builds the demo content for today: an active announcement and a schedule updated during the current season. */
export function buildSampleContent(today: IsoDate): DojoContent {
  const seasonUpdate = `${seasonOf(today).start.slice(0, 4)}-09-03`
  return {
    announcement: { text: SAMPLE_ANNOUNCEMENT_TEXT, publishedOn: addDays(today, -2), expiresOn: addDays(today, 5) },
    schedule: { updatedOn: seasonUpdate <= today ? seasonUpdate : today, courses: SAMPLE_COURSES },
  }
}

/** Builds the demo posts with publication dates counted back from today. */
export function buildSamplePosts(today: IsoDate): Post[] {
  return SAMPLE_POSTS.map(({ daysAgo, ...post }) => ({ ...post, publishedOn: addDays(today, -daysAgo) }))
}
