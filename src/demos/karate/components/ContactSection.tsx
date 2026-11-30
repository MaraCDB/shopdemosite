import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { dojoContact } from '../contact'
import { TRIAL_MESSAGE, whatsappLink } from '../whatsapp'
import { MapSketch } from './MapSketch'

/** Contact section with address, phone, email, a WhatsApp button and the schematic map. */
export function ContactSection() {
  return (
    <section id="contatti" className="karate-section karate-section--band" aria-labelledby="karate-contact-title">
      <div className="karate-container karate-contact">
        <div className="karate-contact__details">
          <h2 id="karate-contact-title" className="karate-section__title">
            Dove siamo
          </h2>
          <address className="karate-contact__list">
            <p className="karate-contact__row">
              <MapPin size={20} aria-hidden="true" />
              <span>{dojoContact.address}</span>
            </p>
            <a href={dojoContact.phoneHref} className="karate-contact__row karate-contact__link">
              <Phone size={20} aria-hidden="true" />
              <span>{dojoContact.phone}</span>
            </a>
            <a href={`mailto:${dojoContact.email}`} className="karate-contact__row karate-contact__link">
              <Mail size={20} aria-hidden="true" />
              <span>{dojoContact.email}</span>
            </a>
          </address>
          <a
            href={whatsappLink(TRIAL_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="karate-btn karate-contact__cta"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Scrivici su WhatsApp
          </a>
        </div>
        <MapSketch />
      </div>
    </section>
  )
}
