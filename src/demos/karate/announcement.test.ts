import { describe, expect, it } from 'vitest'
import {
  ANNOUNCEMENT_MAX_LENGTH,
  announcementProblems,
  createAnnouncementDraft,
  draftFromAnnouncement,
  isAnnouncementVisible,
  publishAnnouncements,
  visibleAnnouncements,
} from './announcement'
import type { AnnouncementDraft } from './announcement'
import type { Announcement } from './content'

const notice: Announcement = { id: 'a', text: 'Esami di cintura', publishedOn: '2026-11-27', expiresOn: '2026-12-04' }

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
})

describe('visibleAnnouncements', () => {
  const makeNotice = (id: string, publishedOn: string, expiresOn = '2026-12-31'): Announcement => ({
    id,
    text: id,
    publishedOn,
    expiresOn,
  })

  it('lists visible announcements newest first and drops expired ones', () => {
    const announcements = [
      makeNotice('older', '2026-11-25'),
      makeNotice('newest', '2026-11-29'),
      makeNotice('middle', '2026-11-27'),
      makeNotice('expired', '2026-11-28', '2026-11-30'),
    ]
    expect(visibleAnnouncements(announcements, '2026-12-01').map((item) => item.id)).toEqual([
      'newest',
      'middle',
      'older',
    ])
  })

  it('keeps list order for announcements published on the same day', () => {
    const announcements = [makeNotice('first', '2026-11-27'), makeNotice('second', '2026-11-27')]
    expect(visibleAnnouncements(announcements, '2026-12-01').map((item) => item.id)).toEqual(['first', 'second'])
  })

  it('does not mutate the input', () => {
    const announcements = [makeNotice('older', '2026-11-25'), makeNotice('newest', '2026-11-29')]
    visibleAnnouncements(announcements, '2026-12-01')
    expect(announcements.map((item) => item.id)).toEqual(['older', 'newest'])
  })
})

describe('announcementProblems', () => {
  const today = '2026-11-29'
  const draftWith = (overrides: Partial<AnnouncementDraft>): AnnouncementDraft => ({
    id: 'a',
    text: 'Esami',
    expiresOn: '2026-12-04',
    ...overrides,
  })

  it('flags blank text', () => {
    expect(announcementProblems(draftWith({ text: '   ' }), today)).toEqual(["Scrivi il testo dell'avviso."])
  })

  it('flags text over the limit', () => {
    expect(announcementProblems(draftWith({ text: 'x'.repeat(121) }), today)).toEqual([
      "L'avviso può avere al massimo 120 caratteri.",
    ])
  })

  it('accepts text of exactly the limit, measured after trimming', () => {
    const text = ` ${'x'.repeat(ANNOUNCEMENT_MAX_LENGTH)} `
    expect(announcementProblems(draftWith({ text }), today)).toEqual([])
  })

  it('flags a date that does not exist', () => {
    expect(announcementProblems(draftWith({ expiresOn: '2027-02-30' }), today)).toEqual([
      'Scegli una data di scadenza valida.',
    ])
  })

  it('flags an empty date', () => {
    expect(announcementProblems(draftWith({ expiresOn: '' }), today)).toEqual(['Scegli una data di scadenza valida.'])
  })

  it('flags an expiry in the past', () => {
    expect(announcementProblems(draftWith({ expiresOn: '2026-11-28' }), today)).toEqual([
      'La scadenza non può essere nel passato.',
    ])
  })

  it('accepts an expiry today', () => {
    expect(announcementProblems(draftWith({ expiresOn: '2026-11-29' }), today)).toEqual([])
  })

  it('reports text and date problems together', () => {
    expect(announcementProblems(draftWith({ text: '', expiresOn: '2026-11-28' }), today)).toEqual([
      "Scrivi il testo dell'avviso.",
      'La scadenza non può essere nel passato.',
    ])
  })
})

describe('createAnnouncementDraft', () => {
  it('builds an empty draft expiring in a week with an unused id', () => {
    const existing: AnnouncementDraft[] = [{ id: 'notice-taken', text: 'x', expiresOn: '2026-12-01' }]
    const draft = createAnnouncementDraft(existing, '2026-12-01', 1_700_000_000_000)
    expect(draft).toMatchObject({ text: '', expiresOn: '2026-12-08' })
    expect(draft.id.startsWith('notice-')).toBe(true)
    expect(existing.map((item) => item.id)).not.toContain(draft.id)
  })
})

describe('draftFromAnnouncement', () => {
  it('keeps id, text and expiry only', () => {
    expect(draftFromAnnouncement({ id: 'a', text: 'Gara', publishedOn: '2026-11-20', expiresOn: '2026-12-10' })).toEqual({
      id: 'a',
      text: 'Gara',
      expiresOn: '2026-12-10',
    })
  })
})

describe('publishAnnouncements', () => {
  const today = '2026-12-01'
  const stored: Announcement = { id: 'a', text: 'Gara', publishedOn: '2026-11-20', expiresOn: '2026-12-10' }
  const unchangedDraft: AnnouncementDraft = { id: 'a', text: 'Gara', expiresOn: '2026-12-10' }

  function publishedOf(result: ReturnType<typeof publishAnnouncements>): Announcement[] {
    if (!result.ok) throw new Error('expected a successful publication')
    return result.announcements
  }

  it('keeps the stored publication date of an unchanged draft', () => {
    expect(publishedOf(publishAnnouncements([unchangedDraft], [stored], today))).toEqual([stored])
  })

  it('keeps the stored publication date when only the expiry changes', () => {
    const drafts = [{ ...unchangedDraft, expiresOn: '2026-12-20' }]
    expect(publishedOf(publishAnnouncements(drafts, [stored], today))[0]).toMatchObject({
      publishedOn: '2026-11-20',
      expiresOn: '2026-12-20',
    })
  })

  it('stamps today when the text changed', () => {
    const drafts = [{ ...unchangedDraft, text: ' Gara rinviata ' }]
    expect(publishedOf(publishAnnouncements(drafts, [stored], today))[0]).toMatchObject({
      text: 'Gara rinviata',
      publishedOn: today,
    })
  })

  it('does not count surrounding spaces as a text change', () => {
    const drafts = [{ ...unchangedDraft, text: '  Gara ' }]
    expect(publishedOf(publishAnnouncements(drafts, [stored], today))[0].publishedOn).toBe('2026-11-20')
  })

  it('stamps today on a new draft', () => {
    const newDraft: AnnouncementDraft = { id: 'b', text: 'Nuovo', expiresOn: '2026-12-08' }
    const published = publishedOf(publishAnnouncements([unchangedDraft, newDraft], [stored], today))
    expect(published.map((item) => [item.id, item.publishedOn])).toEqual([
      ['a', '2026-11-20'],
      ['b', today],
    ])
  })

  describe('with an expired stored announcement', () => {
    const expiredStored: Announcement = { ...stored, expiresOn: '2026-11-28' }
    const expiredDraft: AnnouncementDraft = { ...unchangedDraft, expiresOn: '2026-11-28' }
    const validDraft: AnnouncementDraft = { id: 'b', text: 'Nuovo', expiresOn: '2026-12-08' }

    it('drops it silently when the draft is unchanged', () => {
      const published = publishedOf(publishAnnouncements([expiredDraft, validDraft], [expiredStored], today))
      expect(published.map((item) => item.id)).toEqual(['b'])
    })

    it('keeps it, with its publication date, when the expiry is moved ahead', () => {
      const renewed = { ...expiredDraft, expiresOn: '2026-12-08' }
      expect(publishedOf(publishAnnouncements([renewed], [expiredStored], today))).toEqual([
        { ...expiredStored, expiresOn: '2026-12-08' },
      ])
    })
  })

  it('reports problems by draft id and publishes nothing', () => {
    const pastDraft: AnnouncementDraft = { id: 'b', text: 'Nuovo', expiresOn: '2026-11-30' }
    expect(publishAnnouncements([unchangedDraft, pastDraft], [stored], today)).toEqual({
      ok: false,
      problems: { b: ['La scadenza non può essere nel passato.'] },
    })
  })

  it('publishes an empty list', () => {
    expect(publishAnnouncements([], [stored], today)).toEqual({ ok: true, announcements: [] })
  })
})
