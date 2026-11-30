import {
  AGE_RANGE_MAX_LENGTH,
  COURSE_NAME_MAX_LENGTH,
  COURSES_MAX,
  LESSONS_PER_COURSE_MAX,
  TIME_PATTERN,
  WEEKDAYS,
} from './content'
import type { Course, Lesson, WeekdayId } from './content'

const WEEKDAY_INDEX = new Map<WeekdayId, number>(WEEKDAYS.map((weekday, index) => [weekday.id, index]))
const WEEKDAY_SHORT_NAME = new Map<WeekdayId, string>(WEEKDAYS.map((weekday) => [weekday.id, weekday.short]))

/** Returns a copy of the lessons ordered by weekday, then by start time. */
export function sortLessons(lessons: Lesson[]): Lesson[] {
  return [...lessons].sort(
    (first, second) =>
      (WEEKDAY_INDEX.get(first.day) ?? 0) - (WEEKDAY_INDEX.get(second.day) ?? 0) ||
      first.start.localeCompare(second.start),
  )
}

/** Formats a lesson as "lun 17:00–18:00". */
export function formatLesson(lesson: Lesson): string {
  return `${WEEKDAY_SHORT_NAME.get(lesson.day)} ${lesson.start}–${lesson.end}`
}

/** Joins the course name and age range into one label. */
export function courseLabel(course: Course): string {
  return `${course.name} ${course.ageRange}`.trim()
}

function lessonProblems(lesson: Lesson, courseNumber: number, lessonNumber: number): string[] {
  const position = `Corso ${courseNumber}, lezione ${lessonNumber}`
  if (!TIME_PATTERN.test(lesson.start) || !TIME_PATTERN.test(lesson.end)) {
    return [`${position}: scrivi l'ora di inizio e di fine.`]
  }
  return lesson.end > lesson.start ? [] : [`${position}: l'ora di fine deve venire dopo l'inizio.`]
}

function courseProblems(course: Course, courseNumber: number): string[] {
  const problems: string[] = []
  const nameLength = course.name.trim().length
  if (nameLength === 0) problems.push(`Corso ${courseNumber}: scrivi il nome.`)
  else if (nameLength > COURSE_NAME_MAX_LENGTH) {
    problems.push(`Corso ${courseNumber}: il nome può avere al massimo ${COURSE_NAME_MAX_LENGTH} caratteri.`)
  }
  if (course.ageRange.trim().length > AGE_RANGE_MAX_LENGTH) {
    problems.push(`Corso ${courseNumber}: la fascia d'età può avere al massimo ${AGE_RANGE_MAX_LENGTH} caratteri.`)
  }
  if (course.lessons.length === 0) problems.push(`Corso ${courseNumber}: aggiungi almeno una lezione.`)
  else if (course.lessons.length > LESSONS_PER_COURSE_MAX) {
    problems.push(`Corso ${courseNumber}: al massimo ${LESSONS_PER_COURSE_MAX} lezioni.`)
  }
  course.lessons.forEach((lesson, index) => problems.push(...lessonProblems(lesson, courseNumber, index + 1)))
  return problems
}

/** Lists every problem that prevents the courses from being saved, in Italian. */
export function scheduleProblems(courses: Course[]): string[] {
  const problems: string[] = []
  if (courses.length === 0) problems.push('Aggiungi almeno un corso.')
  else if (courses.length > COURSES_MAX) problems.push(`Aggiungi al massimo ${COURSES_MAX} corsi.`)
  courses.forEach((course, index) => problems.push(...courseProblems(course, index + 1)))
  return problems
}
