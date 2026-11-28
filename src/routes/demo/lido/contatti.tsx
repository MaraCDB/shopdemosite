import { createFileRoute } from '@tanstack/react-router'
import { ContactForm } from '@/demos/lido/components/ContactForm'
import { MapSketch } from '@/demos/lido/components/MapSketch'
import { lidoContact } from '@/demos/lido/contact'
import { lidoHours, seasonLabel } from '@/demos/lido/hours'

export const Route = createFileRoute('/demo/lido/contatti')({
  component: LidoContactsPage,
})

function LidoContactsPage() {
  return (
    <>
      <section className="lido-section">
        <div className="lido-container">
          <span className="lido-kicker">Dove siamo</span>
          <h1 className="lido-title">Contatti</h1>
          <p className="lido-lead">{seasonLabel}.</p>
          <div className="lido-contact-grid">
            <div className="lido-contact-info">
              <h2 className="lido-contact-info__heading">Orari</h2>
              <dl className="lido-contact-hours">
                {lidoHours.map((entry) => (
                  <div key={entry.label} className="lido-contact-hours__row">
                    <dt>{entry.label}</dt>
                    <dd>{entry.value}</dd>
                  </div>
                ))}
              </dl>
              <h2 className="lido-contact-info__heading">Come trovarci</h2>
              <address className="lido-contact-address">
                <span>{lidoContact.address}</span>
                <a href={lidoContact.phoneHref}>Telefono {lidoContact.phone}</a>
                <a href={lidoContact.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
                <a href={`mailto:${lidoContact.email}`}>{lidoContact.email}</a>
              </address>
            </div>
            <MapSketch />
          </div>
        </div>
      </section>

      <section className="lido-section lido-contact-section" id="scrivici">
        <div className="lido-container">
          <span className="lido-kicker">Scrivici</span>
          <h2 className="lido-title">Un messaggio al lido</h2>
          <p className="lido-lead">Domande, gruppi o eventi: lascia due righe e ti rispondiamo.</p>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
