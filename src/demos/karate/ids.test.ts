import { describe, expect, it } from 'vitest'
import { createListItemId, problemsByDraftId } from './ids'

describe('createListItemId', () => {
  const now = 1_700_000_000_000

  it('starts with the prefix and avoids existing ids', () => {
    const existingIds = ['entry-a', 'entry-b']
    const id = createListItemId('entry', existingIds, now)
    expect(id.startsWith('entry-')).toBe(true)
    expect(existingIds).not.toContain(id)
  })

  it('adds a numeric suffix when the base id is already taken', () => {
    const baseId = createListItemId('entry', ['other'], now)
    expect(createListItemId('entry', [baseId], now)).toBe(`${baseId}-1`)
  })

  it('keeps incrementing the suffix until the id is unique', () => {
    const baseId = createListItemId('entry', ['a', 'b'], now)
    expect(createListItemId('entry', [baseId, `${baseId}-1`], now)).toBe(`${baseId}-2`)
  })
})

describe('problemsByDraftId', () => {
  const problemsOf = (draft: { id: string; text: string }) => (draft.text === '' ? ['Testo vuoto'] : [])

  it('lists only the drafts that have problems', () => {
    const drafts = [
      { id: 'a', text: '' },
      { id: 'b', text: 'ok' },
    ]
    expect(problemsByDraftId(drafts, problemsOf)).toEqual({ a: ['Testo vuoto'] })
  })

  it('returns an empty object when no draft has problems', () => {
    expect(problemsByDraftId([{ id: 'b', text: 'ok' }], problemsOf)).toEqual({})
  })

  it('returns an empty object for an empty list', () => {
    expect(problemsByDraftId([], problemsOf)).toEqual({})
  })
})
