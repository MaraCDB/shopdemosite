import { describe, expect, it } from 'vitest'
import {
  ANNOUNCEMENT_MAX_LENGTH,
  announcementProblems,
  isAnnouncementVisible,
  publishAnnouncement,
} from './announcement'

const notice = { text: 'Esami di cintura', publishedOn: '2026-11-27', expiresOn: '2026-12-04' }

describe('isAnnouncementVisible', () => {
  it('is visible on the expiry day', () => {
    expect(isAnnouncementVisible(notice, '2026-12-04')).toBe(true)
  })

  it('is hidden the day after expiry', () => {
    expect(isAnnouncementVisible(notice, '2026-12-05')).toBe(false)
  })

  it('is hidden before the publication day', () => {
    expect(isAnnouncementVisible(notice, '2026-11-26')).toBe(false)
  })

  it('is visible on the publication day', () => {
    expect(isAnnouncementVisible(notice, '2026-11-27')).toBe(true)
  })

  it('is hidden when there is no announcement', () => {
    expect(isAnnouncementVisible(null, '2026-11-29')).toBe(false)
  })
})

describe('announcementProblems', () => {
  const today = '2026-11-29'

  it('flags blank text', () => {
    expect(announcementProblems({ text: '   ', expiresOn: '2026-12-04' }, today)).toEqual([
      "Scrivi il testo dell'avviso.",
    ])
  })

  it('flags text over the limit', () => {
    expect(announcementProblems({ text: 'x'.repeat(121), expiresOn: '2026-12-04' }, today)).toEqual([
      "L'avviso può avere al massimo 120 caratteri.",
    ])
  })

  it('accepts text of exactly the limit, measured after trimming', () => {
    const text = ` ${'x'.repeat(ANNOUNCEMENT_MAX_LENGTH)} `
    expect(announcementProblems({ text, expiresOn: '2026-12-04' }, today)).toEqual([])
  })

  it('flags a date that does not exist', () => {
    expect(announcementProblems({ text: 'Esami', expiresOn: '2027-02-30' }, today)).toEqual([
      'Scegli una data di scadenza valida.',
    ])
  })

  it('flags an empty date', () => {
    expect(announcementProblems({ text: 'Esami', expiresOn: '' }, today)).toEqual([
      'Scegli una data di scadenza valida.',
    ])
  })

  it('flags an expiry in the past', () => {
    expect(announcementProblems({ text: 'Esami', expiresOn: '2026-11-28' }, today)).toEqual([
      'La scadenza non può essere nel passato.',
    ])
  })

  it('accepts an expiry today', () => {
    expect(announcementProblems({ text: 'Esami', expiresOn: '2026-11-29' }, today)).toEqual([])
  })

  it('reports text and date problems together', () => {
    expect(announcementProblems({ text: '', expiresOn: '2026-11-28' }, today)).toEqual([
      "Scrivi il testo dell'avviso.",
      'La scadenza non può essere nel passato.',
    ])
  })
})

describe('publishAnnouncement', () => {
  it('trims the text and stamps today as publication date', () => {
    expect(publishAnnouncement({ text: '  Esami  ', expiresOn: '2026-12-04' }, '2026-11-29')).toEqual({
      text: 'Esami',
      publishedOn: '2026-11-29',
      expiresOn: '2026-12-04',
    })
  })
})
