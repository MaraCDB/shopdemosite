import { WEEKDAYS } from './content'
import type { Course, WeekdayId } from './content'
import { dojoContact } from './contact'
import { courseLabel, sortLessons } from './schedule'

export const TRIAL_MESSAGE = 'Ciao, vorrei prenotare una lezione di prova gratuita al Dojo Kizuna.'

const WEEKDAY_SHORT_NAME = new Map<WeekdayId, string>(WEEKDAYS.map((weekday) => [weekday.id, weekday.short]))

function joinDays(days: WeekdayId[]): string {
  const names = days.map((day) => WEEKDAY_SHORT_NAME.get(day))
  const lastName = names.pop()
  return names.length === 0 ? `${lastName}` : `${names.join(', ')} e ${lastName}`
}

function describeStartTimes(course: Course): string {
  const daysByStart = new Map<string, WeekdayId[]>()
  for (const lesson of sortLessons(course.lessons)) {
    daysByStart.set(lesson.start, [...(daysByStart.get(lesson.start) ?? []), lesson.day])
  }
  return [...daysByStart].map(([start, days]) => `${joinDays(days)} ${start}`).join(', ')
}

/** Builds the trial-lesson request for a course, listing its days and start times. */
export function courseTrialMessage(course: Course): string {
  return `Ciao, vorrei prenotare una lezione di prova gratuita del corso ${courseLabel(course)} (${describeStartTimes(course)}).`
}

/** Builds the WhatsApp link with the message encoded in the query string. */
export function whatsappLink(message: string): string {
  return `${dojoContact.whatsappUrl}?text=${encodeURIComponent(message)}`
}
