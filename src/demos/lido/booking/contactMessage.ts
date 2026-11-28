import { isFilled, isValidEmail } from './form'

export type ContactField = 'name' | 'email' | 'message'

export type ContactMessageInput = {
  name: string
  email: string
  message: string
}

export const CONTACT_CONFIRMATION = 'Grazie, ti rispondiamo entro un giorno. (Demo: nessun messaggio inviato)'

/** Lists the fields of a contact message that are missing or not acceptable, in form order. */
export function findInvalidContactFields({ name, email, message }: ContactMessageInput): ContactField[] {
  const invalidFields: ContactField[] = []
  if (!isFilled(name)) invalidFields.push('name')
  if (!isValidEmail(email)) invalidFields.push('email')
  if (!isFilled(message)) invalidFields.push('message')
  return invalidFields
}
