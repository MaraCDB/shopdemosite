import { describe, expect, it } from 'vitest'
import { isFilled, isValidEmail, isValidPhone } from './form'

describe('form', () => {
  it('accepts valid phone numbers', () => {
    expect(isValidPhone('+39 333 123 4567')).toBe(true)
    expect(isValidPhone('0831 123456')).toBe(true)
    expect(isValidPhone('  0831123456  ')).toBe(true)
  })

  it('rejects invalid phone numbers', () => {
    expect(isValidPhone('abc')).toBe(false)
    expect(isValidPhone('12')).toBe(false)
    expect(isValidPhone(' ')).toBe(false)
    expect(isValidPhone('0831-123456')).toBe(false)
    expect(isValidPhone('39+333123456')).toBe(false)
    expect(isValidPhone('+39 333 123 456 789 0')).toBe(false)
  })

  it('checks that a value is filled', () => {
    expect(isFilled('   ')).toBe(false)
    expect(isFilled('')).toBe(false)
    expect(isFilled(' Anna ')).toBe(true)
  })

  it('accepts valid email addresses', () => {
    expect(isValidEmail('anna@example.it')).toBe(true)
    expect(isValidEmail(' anna@example.it ')).toBe(true)
  })

  it('rejects invalid email addresses', () => {
    expect(isValidEmail('anna')).toBe(false)
    expect(isValidEmail('@example.it')).toBe(false)
    expect(isValidEmail('anna@')).toBe(false)
    expect(isValidEmail('a@b@c.it')).toBe(false)
    expect(isValidEmail(' ')).toBe(false)
  })
})
