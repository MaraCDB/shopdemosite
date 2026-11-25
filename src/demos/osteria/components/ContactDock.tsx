import { WhatsAppIcon } from '@/demos/osteria/components/WhatsAppIcon'
import { scrollToSection } from '@/demos/osteria/scrollToSection'

export const whatsappUrl =
  'https://wa.me/390000000000?text=Buongiorno%2C%20vorrei%20prenotare%20un%20tavolo'

/** Fixed contact bar on mobile and floating WhatsApp button on desktop for the Osteria demo. */
export function ContactDock() {
  return (
    <>
      <div className="dock" role="navigation" aria-label="Contatti rapidi">
        <a className="wa" href={whatsappUrl} target="_blank" rel="noopener" aria-label="Scrivici su WhatsApp">
          <WhatsAppIcon />
          WhatsApp
        </a>
        <a href="tel:+390000000000" aria-label="Chiama il ristorante">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
          </svg>
          Chiama
        </a>
        <a className="go" href="#prenota" onClick={scrollToSection} aria-label="Vai alla prenotazione">
          Prenota
        </a>
      </div>
      <a className="fab" href={whatsappUrl} target="_blank" rel="noopener" aria-label="Scrivici su WhatsApp">
        <WhatsAppIcon />
      </a>
    </>
  )
}
