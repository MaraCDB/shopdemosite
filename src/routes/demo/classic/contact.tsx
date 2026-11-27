import { useEffect, useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export const Route = createFileRoute('/demo/classic/contact')({
  component: ContactPage,
})

function ContactPage() {
  const [submitCount, setSubmitCount] = useState(0)
  const statusRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (submitCount > 0) statusRef.current?.focus()
  }, [submitCount])

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="font-[family-name:var(--script)] text-3xl font-semibold text-[var(--ink)] mb-2">Contatti</h1>
      <p className="text-[var(--mute)] mb-8">Ci farebbe piacere sentirti. Passa a trovarci, chiama o inviaci un messaggio.</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Contact Info */}
        <div className="space-y-8">
          <div className="bg-[var(--paper)] border border-[var(--line)] rounded-xl p-6 space-y-5">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-[var(--line)] rounded-lg shrink-0">
                <MapPin size={20} className="text-[var(--mute)]" />
              </div>
              <div>
                <h3 className="font-semibold text-[var(--ink)]">Indirizzo</h3>
                <p className="text-[var(--mute)] text-sm mt-0.5">Stazione FS di Rovereto<br />Piazzale Orsi, 38068 Rovereto (TN)</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2 bg-[var(--line)] rounded-lg shrink-0">
                <Phone size={20} className="text-[var(--mute)]" />
              </div>
              <div>
                <h3 className="font-semibold text-[var(--ink)]">Telefono</h3>
                <a href="tel:+15551234567" className="text-[var(--mute)] text-sm mt-0.5 hover:text-[var(--ink)] transition-colors">
                  (555) 123-4567
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2 bg-[var(--line)] rounded-lg shrink-0">
                <Mail size={20} className="text-[var(--mute)]" />
              </div>
              <div>
                <h3 className="font-semibold text-[var(--ink)]">Email</h3>
                <a href="mailto:hello@smallbusiness.com" className="text-[var(--mute)] text-sm mt-0.5 hover:text-[var(--ink)] transition-colors">
                  hello@smallbusiness.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2 bg-[var(--line)] rounded-lg shrink-0">
                <Clock size={20} className="text-[var(--mute)]" />
              </div>
              <div>
                <h3 className="font-semibold text-[var(--ink)]">Orari</h3>
                <ul className="text-[var(--mute)] text-sm mt-0.5 space-y-0.5">
                  <li>Lun – Ven: 9:00 – 18:00</li>
                  <li>Sabato: 10:00 – 16:00</li>
                  <li>Domenica: Chiuso</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[var(--paper)] border border-[var(--line)] rounded-xl p-6">
            <h2 className="text-lg font-semibold text-[var(--ink)] mb-4">Inviaci un Messaggio</h2>
            <form
              name="contact"
              onSubmit={(event) => {
                event.preventDefault()
                setSubmitCount((count) => count + 1)
              }}
              className="space-y-4"
            >
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[var(--ink)] mb-1">Nome</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Il tuo nome"
                  className="w-full border border-[var(--line)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brass)]"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[var(--ink)] mb-1">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full border border-[var(--line)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brass)]"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[var(--ink)] mb-1">Messaggio</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Come possiamo aiutarti?"
                  className="w-full border border-[var(--line)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brass)] resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[var(--brass)] text-[var(--ink)] rounded-lg py-2 px-4 text-sm font-medium hover:bg-[var(--brass-soft)] transition-colors"
              >
                Invia Messaggio
              </button>
              {submitCount > 0 && (
                <p ref={statusRef} tabIndex={-1} role="status" className="text-sm text-[var(--mute)]">Questa è una demo, il messaggio non viene inviato.</p>
              )}
            </form>
          </div>
        </div>

        {/* Map */}
        <div className="rounded-xl overflow-hidden border border-[var(--line)] h-full min-h-[400px]">
          <iframe
            title="Stazione FS di Rovereto"
            src="https://www.openstreetmap.org/export/embed.html?bbox=11.0206%2C45.8846%2C11.0406%2C45.8946&layer=mapnik&marker=45.8896%2C11.0306"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: '400px' }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="bg-[var(--paper)] px-4 py-2 text-xs text-[var(--mute)] text-center">
            Dati mappa © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline hover:text-[var(--ink)]">OpenStreetMap</a> contributori
          </div>
        </div>
      </div>
    </div>
  )
}
