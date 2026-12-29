import type { ReactNode } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { PortfolioHeader } from '../components/portfolio/PortfolioHeader'
import { contactEmail, contactMailto } from '../components/portfolio/contact'

export const Route = createFileRoute('/privacy')({
  head: () => ({
    meta: [{ title: 'Privacy | Mara · Siti demo' }],
  }),
  component: PrivacyPage,
})

const googlePrivacyUrl = 'https://policies.google.com/privacy'

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

function PrivacyPage() {
  return (
    <div className="comic-home">
      <PortfolioHeader />
      <main className="comic-privacy">
        <h1>Privacy</h1>
        <div className="comic-privacy__summary">
          <p className="comic-privacy__label">In breve</p>
          <p>
            Questi siti sono esempi: le attività sono inventate e i moduli non inviano niente.
            Niente registrazione, niente pubblicità, niente statistiche.
          </p>
        </div>

        <section>
          <h2>Chi gestisce il sito</h2>
          <p>
            Mara Melchiori, P. IVA 02815400227. Per qualsiasi domanda scrivimi a{' '}
            <a href={contactMailto}>{contactEmail}</a>.
          </p>
          <p>
            Questa pagina vale per tutte le demo su demo.maramelchiori.it. I giochi del Lab hanno{' '}
            <ExternalLink href="https://lab.maramelchiori.it/privacy/">la loro pagina privacy</ExternalLink>.
          </p>
        </section>

        <section>
          <h2>Cosa succede a quello che scrivi</h2>
          <p>
            Moduli, prenotazioni e ordini sono finti: quello che scrivi non viene inviato a nessuno.
            Non serve usare dati veri.
          </p>
          <p>
            Alcune demo ricordano qualcosa nella memoria del browser, per esempio il carrello di
            Classic o le modifiche nell'area associazione del Dojo Kizuna. Resta sul tuo dispositivo
            e puoi cancellarlo dalle impostazioni del browser.
          </p>
          <p>Le demo non usano cookie propri: per questo non trovi nessun banner.</p>
        </section>

        <section>
          <h2>Cosa registra il server</h2>
          <p>
            Come quasi tutti i siti, il server annota indirizzo IP, data e ora, pagina richiesta,
            pagina di provenienza e tipo di browser. Serve a far funzionare il sito e a proteggerlo
            dagli abusi (legittimo interesse, art. 6, par. 1, lett. f del GDPR). Questi dati si
            cancellano da soli dopo circa due settimane.
          </p>
          <p>
            Il server è fornito da Contabo GmbH, società tedesca (
            <ExternalLink href="https://contabo.com/en/legal/privacy/">informativa</ExternalLink>).
          </p>
        </section>

        <section>
          <h2>Servizi esterni</h2>
          <p>
            Le pagine dei contatti di Classic e Nature mostrano una mappa di OpenStreetMap, che
            riceve l'indirizzo IP e può inviare un cookie tecnico (
            <ExternalLink href="https://osmfoundation.org/wiki/Privacy_Policy">informativa</ExternalLink>).
            La mappa serve a far vedere come sarebbe la pagina di un'attività vera (legittimo
            interesse, art. 6, par. 1, lett. f del GDPR). OpenStreetMap è gestita da una fondazione
            con sede nel Regno Unito, Paese che la Commissione europea considera adeguato per la
            protezione dei dati.
          </p>
          <p>
            I pulsanti verso WhatsApp, Facebook, Instagram, X o Google Maps aprono quei servizi solo
            se li tocchi: da lì valgono le loro regole.
          </p>
        </section>

        <section>
          <h2>Se mi contatti</h2>
          <p>
            Se mi scrivi per email o su WhatsApp, uso i tuoi dati solo per risponderti (legittimo
            interesse, art. 6, par. 1, lett. f del GDPR) e per preparare quello che mi chiedi (lett.
            b). Li tengo finché la conversazione è aperta, poi li cancello. Se diventi cliente,
            conservo quelli che la legge mi obbliga a tenere. L'email passa da Gmail (Google), i
            messaggi da WhatsApp (Meta): queste società possono trattarli anche fuori dall'Unione
            Europea, con le garanzie descritte nelle informative di{' '}
            <ExternalLink href={googlePrivacyUrl}>Google</ExternalLink> e{' '}
            <ExternalLink href="https://www.whatsapp.com/legal/privacy-policy-eea">WhatsApp</ExternalLink>.
          </p>
        </section>

        <section>
          <h2>I tuoi diritti</h2>
          <p>
            Puoi chiedermi di vedere, correggere o cancellare i dati che ti riguardano, di riceverne
            una copia, di limitarne l'uso oppure opporti: basta un'email. Puoi anche fare reclamo al{' '}
            <ExternalLink href="https://www.garanteprivacy.it/">
              Garante per la protezione dei dati personali
            </ExternalLink>
            .
          </p>
        </section>

        <div className="comic-privacy__end">
          <p>Aggiornata il 29 dicembre 2026.</p>
          <a href="/" className="comic-pill comic-pill--sun">Torna ai siti demo</a>
        </div>
      </main>
    </div>
  )
}
