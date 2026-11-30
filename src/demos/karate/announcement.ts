import { isValidIsoDate } from '../lido/booking/season'
import type { IsoDate } from '../lido/booking/season'
import { ANNOUNCEMENT_TEXT_MAX_LENGTH } from './content'
import type { Announcement } from './content'

export const ANNOUNCEMENT_MAX_LENGTH = ANNOUNCEMENT_TEXT_MAX_LENGTH

export type AnnouncementDraft = { text: string; expiresOn: string }

/** Tells whether the announcement exists and today falls between its publication and expiry dates. */
export function isAnnouncementVisible(announcement: Announcement | null, today: IsoDate): boolean {
  return announcement !== null && announcement.publishedOn <= today && today <= announcement.expiresOn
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

/** Builds the announcement published today from a valid draft. */
export function publishAnnouncement(draft: AnnouncementDraft, today: IsoDate): Announcement {
  return { text: draft.text.trim(), publishedOn: today, expiresOn: draft.expiresOn }
}
