import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { KARATE_PHOTOS } from './photos'
import type { PhotoName } from './photos'

const PHOTOS_DIRECTORY = join(process.cwd(), 'public', 'resources', 'karate')

const EXPECTED_SIZES: Record<PhotoName, { width: number; height: number }> = {
  palestra: { width: 1200, height: 670 },
  'palestra-v': { width: 756, height: 1344 },
  'bambini-saluto': { width: 864, height: 1152 },
  'kata-adulto': { width: 895, height: 1120 },
  'maestro-correzione': { width: 895, height: 1120 },
  istruttore: { width: 895, height: 1120 },
  istruttore2: { width: 895, height: 1120 },
  istruttrice: { width: 895, height: 1120 },
  maestri: { width: 1200, height: 800 },
  maestri2: { width: 1200, height: 800 },
  cinture: { width: 1200, height: 800 },
}

const photoNames = Object.keys(KARATE_PHOTOS) as PhotoName[]

describe('KARATE_PHOTOS', () => {
  it('lists the 11 photos', () => {
    expect(photoNames).toHaveLength(11)
  })

  it('matches the real sizes of the 1200 variants', () => {
    expect(KARATE_PHOTOS).toEqual(EXPECTED_SIZES)
  })

  it.each(photoNames)('has both web variants of %s on disk', (name) => {
    expect(existsSync(join(PHOTOS_DIRECTORY, `${name}-600.webp`))).toBe(true)
    expect(existsSync(join(PHOTOS_DIRECTORY, `${name}-1200.webp`))).toBe(true)
  })
})
