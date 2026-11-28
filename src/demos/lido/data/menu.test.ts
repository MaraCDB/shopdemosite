import { describe, expect, it } from 'vitest'
import { allergenNote, formatMenuPrice, lidoMenu, menuHighlights } from './menu'

const allItems = lidoMenu.flatMap((category) => category.groups.flatMap((group) => group.items))

describe('lidoMenu', () => {
  it('has the expected categories in order', () => {
    expect(lidoMenu.map((category) => category.id)).toEqual(['colazione', 'pranzo', 'bar', 'aperitivo'])
  })

  it('has the expected groups for lunch and bar', () => {
    const groupTitles = (id: string) =>
      lidoMenu.find((category) => category.id === id)?.groups.map((group) => group.title)
    expect(groupTitles('pranzo')).toEqual(['Primi', 'Secondi di mare', 'Insalate e friselle'])
    expect(groupTitles('bar')).toEqual(['Caffetteria', 'Cocktail', 'Analcolici'])
  })

  it('has no empty group and only positive prices', () => {
    for (const category of lidoMenu) {
      for (const group of category.groups) expect(group.items.length).toBeGreaterThan(0)
    }
    for (const item of allItems) expect(item.price).toBeGreaterThan(0)
  })
})

describe('menuHighlights', () => {
  it('has four items', () => {
    expect(menuHighlights).toHaveLength(4)
  })

  it('references items of the full menu instead of copying them', () => {
    for (const highlight of menuHighlights) expect(allItems).toContain(highlight)
  })
})

describe('formatMenuPrice', () => {
  it('shows whole prices without decimals', () => {
    expect(formatMenuPrice(16)).toBe('€ 16')
  })

  it('shows fractional prices with a decimal comma', () => {
    expect(formatMenuPrice(1.5)).toBe('€ 1,50')
    expect(formatMenuPrice(1.2)).toBe('€ 1,20')
  })
})

describe('allergenNote', () => {
  it('is not empty', () => {
    expect(allergenNote.length).toBeGreaterThan(0)
  })
})
