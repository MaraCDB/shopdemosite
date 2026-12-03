import { isValidIsoDate } from '../lido/booking/season'
import type { IsoDate } from '../lido/booking/season'
import { ANNOUNCEMENT_TEXT_MAX_LENGTH } from './content'
import type { Announcement } from './content'
import { addDays } from './dates'
import { createListItemId } from './ids'

export const ANNOUNCEMENT_MAX_LENGTH = ANNOUNCEMENT_TEXT_MAX_LENGTH

const DEFAULT_DURATION_DAYS = 7

export type AnnouncementDraft = { id: string; text: string; expiresOn: string }

export type PublishResult =
  | { ok: true; announcements: Announcement[] }
  | { ok: false; problems: Record<string, string[]> }

/** Tells whether today falls between the publication and expiry dates of the announcement. */
export function isAnnouncementVisible(announcement: Announcement, today: IsoDate): boolean {
  return announcement.publishedOn <= today && today <= announcement.expiresOn
}

/** Returns the visible announcements, newest publication first; announcements published on the same day keep their order. */
export function visibleAnnouncements(announcements: Announcement[], today: IsoDate): Announcement[] {
  return announcements
    .filter((announcement) => isAnnouncementVisible(announcement, today))
    .sort((first, second) => second.publishedOn.localeCompare(first.publishedOn))
}

/** Lists the problems that prevent the draft from being published, in Italian. */
export function announcementProblems(draft: AnnouncementDraft, today: IsoDate): string[] {
  const problems: string[] = []
  const textLength = draft.text.trim().length
  if (textLength === 0) problems.push("Scrivi il testo dell'avviso.")
  else if (textLength > ANNOUNCEMENT_MAX_LENGTH) {
    problems.push(`L'avviso può avere al massimo ${ANNOUNCEMENT_MAX_LENGTH} caratteri.`)
  }
  if (!isValidIsoDate(draft.expiresOn)) problems.push('Scegli una data di scadenza valida.')
  else if (draft.expiresOn < today) problems.push('La scadenza non può essere nel passato.')
  return problems
}

/** Builds an empty draft that expires in a week, with an id unused by the existing drafts. */
export function createAnnouncementDraft(
  existing: AnnouncementDraft[],
  today: IsoDate,
  now: number = Date.now(),
): AnnouncementDraft {
  return {
    id: createListItemId(
      'notice',
      existing.map((draft) => draft.id),
      now,
    ),
    text: '',
    expiresOn: addDays(today, DEFAULT_DURATION_DAYS),
  }
}

/** Converts a stored announcement into the draft shown by the editing form. */
export function draftFromAnnouncement(announcement: Announcement): AnnouncementDraft {
  return { id: announcement.id, text: announcement.text, expiresOn: announcement.expiresOn }
}

/**
 * Validates the drafts and builds the announcements to store. Expired drafts that match a stored
 * announcement are dropped first; new or reworded drafts are published today, the others keep their date.
 */
export function publishAnnouncements(
  drafts: AnnouncementDraft[],
  stored: Announcement[],
  today: IsoDate,
): PublishResult {
  const storedById = new Map(stored.map((announcement) => [announcement.id, announcement]))
  const keptDrafts = drafts.filter((draft) => {
    const previous = storedById.get(draft.id)
    return !(draft.expiresOn < today && previous?.expiresOn === draft.expiresOn)
  })
  const problems: Record<string, string[]> = {}
  for (const draft of keptDrafts) {
    const draftProblems = announcementProblems(draft, today)
    if (draftProblems.length > 0) problems[draft.id] = draftProblems
  }
  if (Object.keys(problems).length > 0) return { ok: false, problems }
  return {
    ok: true,
    announcements: keptDrafts.map((draft) => {
      const text = draft.text.trim()
      const previous = storedById.get(draft.id)
      const publishedOn = previous && previous.text === text ? previous.publishedOn : today
      return { id: draft.id, text, publishedOn, expiresOn: draft.expiresOn }
    }),
  }
}
