import { describe, expect, it } from 'vitest'
import { dojoContact } from './contact'
import { SAMPLE_COURSES } from './sampleContent'
import { courseTrialMessage, TRIAL_MESSAGE, whatsappLink } from './whatsapp'

describe('trial messages', () => {
  it('has the generic message', () => {
    expect(TRIAL_MESSAGE).toBe('Ciao, vorrei prenotare una lezione di prova gratuita al Dojo Kizuna.')
  })

  it('groups days that share a start time', () => {
    expect(courseTrialMessage(SAMPLE_COURSES[0])).toBe(
      'Ciao, vorrei prenotare una lezione di prova gratuita del corso Bambini 6–10 (lun e gio 17:00).',
    )
  })

  it('lists different start times separated by commas', () => {
    expect(courseTrialMessage(SAMPLE_COURSES[2])).toBe(
      'Ciao, vorrei prenotare una lezione di prova gratuita del corso Adulti dai 16 anni (mar e ven 19:30, sab 10:00).',
    )
  })

  it('sorts days and joins three of them with a comma and "e"', () => {
    const course = {
      ...SAMPLE_COURSES[0],
      lessons: [
        { day: 'fri' as const, start: '17:00', end: '18:00' },
        { day: 'mon' as const, start: '17:00', end: '18:00' },
        { day: 'wed' as const, start: '17:00', end: '18:00' },
      ],
    }
    expect(courseTrialMessage(course)).toContain('(lun, mer e ven 17:00)')
  })

  it('handles a single lesson', () => {
    const course = { ...SAMPLE_COURSES[0], lessons: [{ day: 'sat' as const, start: '10:00', end: '11:00' }] }
    expect(courseTrialMessage(course)).toContain('(sab 10:00)')
  })
})

describe('whatsappLink', () => {
  it('points to the fictitious dojo number', () => {
    expect(whatsappLink('Ciao').startsWith(`${dojoContact.whatsappUrl}?text=`)).toBe(true)
    expect(whatsappLink('Ciao').startsWith('https://wa.me/390000000000?text=')).toBe(true)
  })

  it('round-trips special characters through the query string', () => {
    const message = 'Corso A&B? #1 + 😀 città – ok'
    const link = whatsappLink(message)
    expect(decodeURIComponent(new URL(link).search.slice('?text='.length))).toBe(message)
    expect(new URL(link).searchParams.get('text')).toBe(message)
  })

  it('keeps a course message intact', () => {
    const message = courseTrialMessage({ ...SAMPLE_COURSES[0], name: 'A&B #1 + ?', ageRange: '6–10 😀' })
    expect(new URL(whatsappLink(message)).searchParams.get('text')).toBe(message)
  })
})
