import { describe, expect, it } from 'vitest'
import { beachRules, beachServices } from './beach'

describe('beach data', () => {
  it('lists the eight beach services with a title and a text', () => {
    expect(beachServices).toHaveLength(8)
    for (const service of beachServices) {
      expect(service.title.length).toBeGreaterThan(0)
      expect(service.text.length).toBeGreaterThan(0)
    }
  })

  it('has unique service titles', () => {
    expect(new Set(beachServices.map((service) => service.title)).size).toBe(beachServices.length)
  })

  it('lists the beach rules as non-empty lines', () => {
    expect(beachRules.length).toBeGreaterThan(0)
    for (const rule of beachRules) expect(rule.trim().length).toBeGreaterThan(0)
  })
})
