import type { IsoDate } from '../lido/booking/season'
import type { Course, Schedule } from './content'

export type Season = { start: IsoDate; end: IsoDate; label: string }

const FIRST_MONTH_OF_SEASON = 9

/** Returns the sports season (1 September to 31 August) that contains the date. */
export function seasonOf(date: IsoDate): Season {
  const year = Number(date.slice(0, 4))
  const month = Number(date.slice(5, 7))
  const startYear = month >= FIRST_MONTH_OF_SEASON ? year : year - 1
  const endYear = startYear + 1
  return {
    start: `${startYear}-09-01`,
    end: `${endYear}-08-31`,
    label: `${startYear}/${String(endYear % 100).padStart(2, '0')}`,
  }
}

/** Tells whether today is still inside the season in which the schedule was updated. */
export function isScheduleCurrent(schedule: Schedule, today: IsoDate): boolean {
  return today <= seasonOf(schedule.updatedOn).end
}

/** Builds a schedule with the given courses, marked as updated today. */
export function confirmSchedule(courses: Course[], today: IsoDate): Schedule {
  return { updatedOn: today, courses }
}
