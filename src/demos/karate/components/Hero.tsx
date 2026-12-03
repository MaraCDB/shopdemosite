import { MessageCircle } from 'lucide-react'
import { TRIAL_MESSAGE, whatsappLink } from '../whatsapp'
import type { DojoState } from '../useDojoContent'
import { CalendarBox } from './CalendarBox'
import { KaratePhoto } from './KaratePhoto'
import { Seal } from './Seal'

const PORTRAIT_SOURCE_SET =
  '/resources/karate/palestra-v-600.webp 600w, /resources/karate/palestra-v-1200.webp 756w'

/** Home presentation: gym photo inside the page container with a dark veil carrying the seal, title, tagline and trial CTA. */
export function Hero({ state }: { state: DojoState | undefined }) {
  return (
    <section className="karate-container karate-hero" aria-labelledby="karate-hero-title">
      <div className="karate-hero__frame">
        <picture className="karate-hero__picture">
          <source media="(max-width: 767px)" srcSet={PORTRAIT_SOURCE_SET} sizes="100vw" />
          <KaratePhoto
            name="palestra"
            alt="Il tatami della palestra del Dojo Kizuna, con le cinture appoggiate su una panca"
            sizes="(min-width: 1184px) 1120px, 100vw"
            className="karate-hero__image"
            loading="eager"
          />
        </picture>
        <div className="karate-hero__veil" aria-hidden="true" />
        <CalendarBox state={state} />
        <div className="karate-hero__content">
          <Seal size="lg" />
          <h1 id="karate-hero-title" className="karate-hero__title">
            ASD Dojo Kizuna
          </h1>
          <p className="karate-hero__tagline">Karate tradizionale · dal 1998 · ASD</p>
          <a
            href={whatsappLink(TRIAL_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="karate-btn karate-hero__cta"
          >
            <MessageCircle size={20} aria-hidden="true" />
            Prova gratis su WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
