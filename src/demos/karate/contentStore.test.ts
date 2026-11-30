import { describe, expect, it } from 'vitest'
import { clearStoredContent, getBrowserStorage, loadStoredContent, storeContent } from './contentStore'
import type { StorageLike } from './contentStore'
import { buildSampleContent } from './sampleContent'
import { STORAGE_KEY } from './storedContent'

const sample = buildSampleContent('2026-11-29')

function createMapStorage(): StorageLike & { entries: Map<string, string> } {
  const entries = new Map<string, string>()
  return {
    entries,
    getItem: (key) => entries.get(key) ?? null,
    setItem: (key, value) => {
      entries.set(key, value)
    },
    removeItem: (key) => {
      entries.delete(key)
    },
  }
}

const throwingStorage: StorageLike = {
  getItem: () => {
    throw new Error('denied')
  },
  setItem: () => {
    throw new Error('quota exceeded')
  },
  removeItem: () => {
    throw new Error('denied')
  },
}

describe('with a working storage', () => {
  it('stores and loads the content', () => {
    const storage = createMapStorage()
    expect(storeContent(storage, sample)).toBe(true)
    expect(storage.entries.has(STORAGE_KEY)).toBe(true)
    expect(loadStoredContent(storage)).toEqual(sample)
  })

  it('returns null when nothing is stored', () => {
    expect(loadStoredContent(createMapStorage())).toBeNull()
  })

  it('returns null for damaged stored data', () => {
    const storage = createMapStorage()
    storage.setItem(STORAGE_KEY, '{broken')
    expect(loadStoredContent(storage)).toBeNull()
  })

  it('clears the stored content', () => {
    const storage = createMapStorage()
    storeContent(storage, sample)
    clearStoredContent(storage)
    expect(loadStoredContent(storage)).toBeNull()
    expect(storage.entries.size).toBe(0)
  })
})

describe('with a storage that throws', () => {
  it('loads null without throwing', () => {
    expect(loadStoredContent(throwingStorage)).toBeNull()
  })

  it('reports a failed save without throwing', () => {
    expect(storeContent(throwingStorage, sample)).toBe(false)
  })

  it('clears without throwing', () => {
    expect(() => clearStoredContent(throwingStorage)).not.toThrow()
  })
})

describe('without a storage', () => {
  it('loads null, fails to save and clears quietly', () => {
    expect(loadStoredContent(undefined)).toBeNull()
    expect(storeContent(undefined, sample)).toBe(false)
    expect(() => clearStoredContent(undefined)).not.toThrow()
  })

  it('returns undefined on the server', () => {
    expect(getBrowserStorage()).toBeUndefined()
  })
})
