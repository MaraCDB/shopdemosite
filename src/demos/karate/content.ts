import { z } from 'zod'
import { isValidIsoDate } from '../lido/booking/season'
import type { IsoDate } from '../lido/booking/season'
import type { PhotoName } from './photos'

export type WeekdayId = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'

export const WEEKDAYS: readonly { id: WeekdayId; short: string; long: string }[] = [
  { id: 'mon', short: 'lun', long: 'lunedì' },
  { id: 'tue', short: 'mar', long: 'martedì' },
  { id: 'wed', short: 'mer', long: 'mercoledì' },
  { id: 'thu', short: 'gio', long: 'giovedì' },
  { id: 'fri', short: 'ven', long: 'venerdì' },
  { id: 'sat', short: 'sab', long: 'sabato' },
  { id: 'sun', short: 'dom', long: 'domenica' },
]

export const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/
export const COURSE_NAME_MAX_LENGTH = 40
export const AGE_RANGE_MAX_LENGTH = 30
export const LESSONS_PER_COURSE_MAX = 7
export const COURSES_MAX = 12
export const ANNOUNCEMENT_TEXT_MAX_LENGTH = 120
export const ANNOUNCEMENTS_MAX = 5
export const CALENDAR_ENTRIES_MAX = 40
export const CALENDAR_TITLE_MAX_LENGTH = 40

const listItemIdSchema = z.string().regex(/^[a-z0-9-]{1,64}$/)
const isoDateSchema = z.string().refine(isValidIsoDate)
const timeSchema = z.string().regex(TIME_PATTERN)

export const lessonSchema = z
  .object({
    day: z.enum(['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']),
    start: timeSchema,
    end: timeSchema,
  })
  .refine((lesson) => lesson.end > lesson.start)

export const courseSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1).max(COURSE_NAME_MAX_LENGTH),
  ageRange: z.string().trim().max(AGE_RANGE_MAX_LENGTH),
  lessons: z.array(lessonSchema).min(1).max(LESSONS_PER_COURSE_MAX),
})

export const scheduleSchema = z.object({
  updatedOn: isoDateSchema,
  courses: z.array(courseSchema).min(1).max(COURSES_MAX),
})

export const announcementSchema = z.object({
  id: listItemIdSchema,
  text: z.string().trim().min(1).max(ANNOUNCEMENT_TEXT_MAX_LENGTH),
  publishedOn: isoDateSchema,
  expiresOn: isoDateSchema,
})

export const calendarEntrySchema = z
  .object({
    id: listItemIdSchema,
    kind: z.enum(['closure', 'event']),
    title: z.string().trim().min(1).max(CALENDAR_TITLE_MAX_LENGTH),
    start: isoDateSchema,
    end: isoDateSchema.nullable(),
    time: timeSchema.nullable(),
  })
  .refine((entry) => entry.end === null || entry.end > entry.start)

export const dojoContentSchema = z.object({
  announcements: z.array(announcementSchema).max(ANNOUNCEMENTS_MAX),
  calendar: z.array(calendarEntrySchema).max(CALENDAR_ENTRIES_MAX),
  schedule: scheduleSchema,
})

export type Lesson = { day: WeekdayId; start: string; end: string }
export type Course = { id: string; name: string; ageRange: string; lessons: Lesson[] }
export type Schedule = { updatedOn: IsoDate; courses: Course[] }
export type Announcement = { id: string; text: string; publishedOn: IsoDate; expiresOn: IsoDate }
export type CalendarEntryKind = 'closure' | 'event'
export type CalendarEntry = {
  id: string
  kind: CalendarEntryKind
  title: string
  start: IsoDate
  end: IsoDate | null
  time: string | null
}
export type DojoContent = { announcements: Announcement[]; calendar: CalendarEntry[]; schedule: Schedule }
export type Post = { id: string; photo: PhotoName; alt: string; text: string; publishedOn: IsoDate }
