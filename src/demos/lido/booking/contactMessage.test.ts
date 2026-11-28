import { describe, expect, it } from 'vitest'
import { findInvalidContactFields } from './contactMessage'

describe('findInvalidContactFields', () => {
  it('returns nothing for a complete message', () => {
    expect(findInvalidContactFields({ name: 'Anna', email: 'anna@example.it', message: 'Buongiorno' })).toEqual([])
  })

  it('flags every missing field in form order', () => {
    expect(findInvalidContactFields({ name: '  ', email: '', message: '' })).toEqual(['name', 'email', 'message'])
  })

  it('flags an invalid email only', () => {
    expect(findInvalidContactFields({ name: 'Anna', email: 'anna@', message: 'Ciao' })).toEqual(['email'])
  })

  it('treats a whitespace-only message as empty', () => {
    expect(findInvalidContactFields({ name: 'Anna', email: 'anna@example.it', message: '   ' })).toEqual(['message'])
  })
})
