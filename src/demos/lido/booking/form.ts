const PHONE_PATTERN = /^\+?[\d ]+$/
const MIN_PHONE_DIGITS = 6
const MAX_PHONE_DIGITS = 13

/** True when the value has at least one non-whitespace character. */
export function isFilled(value: string): boolean {
  return value.trim().length > 0
}

/** True for a phone number with an optional leading plus, digits and spaces, from 6 to 13 digits. */
export function isValidPhone(value: string): boolean {
  const trimmed = value.trim()
  if (!PHONE_PATTERN.test(trimmed)) return false
  const digitCount = trimmed.replace(/\D/g, '').length
  return digitCount >= MIN_PHONE_DIGITS && digitCount <= MAX_PHONE_DIGITS
}

/** True for an address with exactly one at sign, a non-empty local part and a non-empty domain, ignoring surrounding spaces. */
export function isValidEmail(value: string): boolean {
  const parts = value.trim().split('@')
  return parts.length === 2 && parts[0].length > 0 && parts[1].length > 0
}
