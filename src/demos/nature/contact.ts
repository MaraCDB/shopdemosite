export const NATURE_WHATSAPP_NUMBER = '390000000000'

export const AVAILABILITY_MESSAGE = 'Buongiorno, che prodotti sono disponibili oggi?'

/** Builds the wa.me link for the fictitious Nature number with a prefilled message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${NATURE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
