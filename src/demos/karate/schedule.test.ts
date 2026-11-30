import { describe, expect, it } from 'vitest'
import { scheduleSchema } from './content'
import type { Course, Lesson } from './content'
import { SAMPLE_COURSES } from './sampleContent'
import { courseLabel, formatLesson, scheduleProblems, sortLessons } from './schedule'

const [kidsCourse, teensCourse, adultsCourse] = SAMPLE_COURSES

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
    const lessons = Array.from({ length: 8 }, () => kidsCourse.lessons[0])
    expect(scheduleProblems([{ ...kidsCourse, lessons }])).toEqual(['Corso 1: al massimo 7 lezioni.'])
  })

  it('flags more than 12 courses', () => {
    const courses = Array.from({ length: 13 }, (_, index) => ({ ...kidsCourse, id: `c${index}` }))
    expect(scheduleProblems(courses)).toEqual(['Aggiungi al massimo 12 corsi.'])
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
      [{ ...kidsCourse, lessons: Array.from({ length: 7 }, () => kidsCourse.lessons[0]) }],
      Array.from({ length: 12 }, (_, index) => ({ ...kidsCourse, id: `c${index}` })),
      [{ ...kidsCourse, lessons: [{ day: 'sun', start: '00:00', end: '23:59' }] }],
    ]
    for (const courses of candidates) {
      expect(scheduleProblems(courses)).toEqual([])
      expect(scheduleSchema.safeParse({ updatedOn: '2026-11-29', courses }).success).toBe(true)
    }
  })
})
