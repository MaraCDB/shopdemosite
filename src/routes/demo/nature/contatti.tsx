import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { MapPin, Clock, Mail } from 'lucide-react'

export const Route = createFileRoute('/demo/nature/contatti')({
  component: NatureContact,
})

function NatureContact() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  return (
    <div className="nature-products">
      <h1 className="nature-products-title">Contatti</h1>
      <p className="nature-products-intro">Passa a trovarci in bottega o scrivici: ti aspettiamo.</p>

      <div className="nature-contact-cards">
        <section className="nature-contact-card">
          <MapPin aria-hidden="true" size={22} />
          <h2 className="nature-contact-label">Indirizzo</h2>
          <p className="nature-contact-text">
            Stazione FS di Rovereto
            <br />
            Piazzale Orsi, 38068 Rovereto (TN)
          </p>
        </section>
        <section className="nature-contact-card">
          <Clock aria-hidden="true" size={22} />
          <h2 className="nature-contact-label">Orari</h2>
          <ul className="nature-contact-text" role="list">
            <li>Mar – Sab: 8:30 – 19:00</li>
            <li>Domenica: 9:00 – 13:00</li>
            <li>Lunedì: Chiuso</li>
          </ul>
        </section>
        <section className="nature-contact-card">
          <Mail aria-hidden="true" size={22} />
          <h2 className="nature-contact-label">Email</h2>
          <p className="nature-contact-text">
            <a href="mailto:bottega@nature.demo">bottega@nature.demo</a>
          </p>
        </section>
      </div>

      <div className="nature-contact-layout">
        <form
          name="nature-contact"
          className="nature-contact-form"
          onSubmit={(event) => {
            event.preventDefault()
            setIsSubmitted(true)
          }}
        >
          <h2 className="nature-contact-form-title">Scrivici</h2>
          <div className="nature-order-field">
            <label htmlFor="contact-name">Nome</label>
            <input id="contact-name" name="name" type="text" required placeholder="Il tuo nome" />
          </div>
          <div className="nature-order-field">
            <label htmlFor="contact-email">Email</label>
            <input id="contact-email" name="email" type="email" required placeholder="tua@email.it" />
          </div>
          <div className="nature-order-field">
            <label htmlFor="contact-message">Messaggio</label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              placeholder="Come possiamo aiutarti?"
            />
          </div>
          <button type="submit" className="nature-order-submit">
            Invia messaggio
          </button>
          <p role="status" className="nature-order-status">
            {isSubmitted ? 'Questa è una demo, il messaggio non viene inviato.' : ''}
          </p>
        </form>
        <div className="nature-contact-map">
          <iframe
            title="Stazione FS di Rovereto"
            src="https://www.openstreetmap.org/export/embed.html?bbox=11.0206%2C45.8846%2C11.0406%2C45.8946&layer=mapnik&marker=45.8896%2C11.0306"
            width="100%"
            height="100%"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  )
}
