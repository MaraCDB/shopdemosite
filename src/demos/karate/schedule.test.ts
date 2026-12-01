import { describe, expect, it } from 'vitest'
import { LESSONS_PER_COURSE_MAX, scheduleSchema } from './content'
import type { Course, Lesson } from './content'
import { SAMPLE_COURSES } from './sampleContent'
import {
  courseLabel,
  createCourseId,
  createDefaultLesson,
  formatLesson,
  scheduleProblems,
  sortLessons,
} from './schedule'

const [kidsCourse, teensCourse, adultsCourse] = SAMPLE_COURSES

function distinctLesson(index: number): Lesson {
  return { day: 'mon', start: `1${index}:00`, end: `1${index}:30` }
}

describe('formatLesson', () => {
  it('writes weekday and times with an en dash', () => {
    expect(formatLesson({ day: 'mon', start: '17:00', end: '18:00' })).toBe('lun 17:00–18:00')
  })
})

describe('sortLessons', () => {
  const lessons: Lesson[] = [
    { day: 'thu', start: '17:00', end: '18:00' },
    { day: 'mon', start: '18:00', end: '19:00' },
    { day: 'mon', start: '17:00', end: '18:00' },
  ]

  it('orders by weekday, then by start time', () => {
    expect(sortLessons(lessons).map(formatLesson)).toEqual(['lun 17:00–18:00', 'lun 18:00–19:00', 'gio 17:00–18:00'])
  })

  it('does not mutate the input', () => {
    const snapshot = structuredClone(lessons)
    sortLessons(lessons)
    expect(lessons).toEqual(snapshot)
  })
})

describe('courseLabel', () => {
  it('joins name and age range', () => {
    expect(courseLabel(adultsCourse)).toBe('Adulti dai 16 anni')
  })

  it('trims when the age range is empty', () => {
    expect(courseLabel({ ...kidsCourse, ageRange: '' })).toBe('Bambini')
  })
})

describe('scheduleProblems', () => {
  it('accepts the sample courses', () => {
    expect(scheduleProblems(SAMPLE_COURSES)).toEqual([])
  })

  it('asks for at least one course', () => {
    expect(scheduleProblems([])).toEqual(['Aggiungi almeno un corso.'])
  })

  it('flags a blank name', () => {
    expect(scheduleProblems([{ ...kidsCourse, name: ' ' }])).toEqual(['Corso 1: scrivi il nome.'])
  })

  it('flags a name over 40 characters', () => {
    expect(scheduleProblems([{ ...kidsCourse, name: 'x'.repeat(41) }])).toEqual([
      'Corso 1: il nome può avere al massimo 40 caratteri.',
    ])
  })

  it('flags a course without lessons', () => {
    expect(scheduleProblems([{ ...kidsCourse, lessons: [] }])).toEqual(['Corso 1: aggiungi almeno una lezione.'])
  })

  it('flags an end time that is not after the start, with 1-based positions', () => {
    const course = { ...teensCourse, lessons: [{ day: 'mon' as const, start: '19:00', end: '19:00' }] }
    expect(scheduleProblems([kidsCourse, course])).toEqual([
      "Corso 2, lezione 1: l'ora di fine deve venire dopo l'inizio.",
    ])
  })

  it('flags an age range over 30 characters', () => {
    expect(scheduleProblems([{ ...kidsCourse, ageRange: 'x'.repeat(31) }])).toEqual([
      "Corso 1: la fascia d'età può avere al massimo 30 caratteri.",
    ])
  })

  it('flags more than 7 lessons', () => {
    const lessons = Array.from({ length: 8 }, (_, index) => distinctLesson(index))
    expect(scheduleProblems([{ ...kidsCourse, lessons }])).toEqual(['Corso 1: al massimo 7 lezioni.'])
  })

  it('flags more than 12 courses', () => {
    const courses = Array.from({ length: 13 }, (_, index) => ({ ...kidsCourse, id: `c${index}` }))
    expect(scheduleProblems(courses)).toEqual(['Aggiungi al massimo 12 corsi.'])
  })

  it('flags a lesson on the same day at the same start time as an earlier one', () => {
    const lessons: Lesson[] = [createDefaultLesson(), { day: 'tue', start: '18:00', end: '19:00' }, createDefaultLesson()]
    expect(scheduleProblems([{ ...kidsCourse, lessons }])).toEqual([
      "Corso 1, lezione 3: c'è già una lezione lo stesso giorno alla stessa ora.",
    ])
  })

  it('accepts the same start time on different days', () => {
    const lessons: Lesson[] = [createDefaultLesson(), { ...createDefaultLesson(), day: 'wed' }]
    expect(scheduleProblems([{ ...kidsCourse, lessons }])).toEqual([])
  })

  it('flags a missing time and skips the order check', () => {
    expect(scheduleProblems([{ ...kidsCourse, lessons: [{ day: 'mon', start: '', end: '18:00' }] }])).toEqual([
      "Corso 1, lezione 1: scrivi l'ora di inizio e di fine.",
    ])
  })

  it('flags a time that is not HH:MM', () => {
    expect(scheduleProblems([{ ...kidsCourse, lessons: [{ day: 'mon', start: '25:00', end: '26:00' }] }])).toEqual([
      "Corso 1, lezione 1: scrivi l'ora di inizio e di fine.",
    ])
  })

  it('never lets a problem-free list fail the schema', () => {
    const candidates: Course[][] = [
      SAMPLE_COURSES,
      [{ ...kidsCourse, name: ` ${'x'.repeat(40)} `, ageRange: `${'y'.repeat(30)} ` }],
      [{ ...kidsCourse, lessons: Array.from({ length: 7 }, (_, index) => distinctLesson(index)) }],
      Array.from({ length: 12 }, (_, index) => ({ ...kidsCourse, id: `c${index}` })),
      [{ ...kidsCourse, lessons: [{ day: 'sun', start: '00:00', end: '23:59' }] }],
    ]
    for (const courses of candidates) {
      expect(scheduleProblems(courses)).toEqual([])
      expect(scheduleSchema.safeParse({ updatedOn: '2026-11-29', courses }).success).toBe(true)
    }
  })
})

describe('createDefaultLesson', () => {
  it('passes the schedule validation inside a course', () => {
    const course: Course = { id: 'new', name: 'Nuovo', ageRange: '', lessons: [createDefaultLesson()] }
    expect(scheduleProblems([course])).toEqual([])
  })

  it('starts on Monday 18:00–19:00 for a course without lessons', () => {
    expect(createDefaultLesson()).toEqual({ day: 'mon', start: '18:00', end: '19:00' })
  })

  it('picks the first weekday without lessons', () => {
    const lessons: Lesson[] = [
      { day: 'mon', start: '17:00', end: '18:00' },
      { day: 'tue', start: '18:00', end: '19:00' },
      { day: 'thu', start: '18:00', end: '19:00' },
    ]
    expect(createDefaultLesson(lessons)).toEqual({ day: 'wed', start: '18:00', end: '19:00' })
  })

  it('adds lessons up to the limit without duplicate slots', () => {
    const lessons: Lesson[] = []
    for (let added = 0; added < LESSONS_PER_COURSE_MAX; added += 1) lessons.push(createDefaultLesson(lessons))
    const course: Course = { id: 'new', name: 'Nuovo', ageRange: '', lessons }
    expect(scheduleProblems([course])).toEqual([])
  })
})

describe('createCourseId', () => {
  const now = 1_700_000_000_000

  it('returns a non-empty id that no existing course uses', () => {
    const id = createCourseId(SAMPLE_COURSES)
    expect(id).not.toBe('')
    expect(SAMPLE_COURSES.map((course) => course.id)).not.toContain(id)
  })

  it('adds a suffix when the base id is already taken and stays unique', () => {
    const baseId = createCourseId([kidsCourse], now)
    const taken = [{ ...kidsCourse, id: baseId }]
    const suffixedId = createCourseId(taken, now)
    expect(suffixedId).toBe(`${baseId}-1`)
    expect(taken.map((course) => course.id)).not.toContain(suffixedId)
  })
})
