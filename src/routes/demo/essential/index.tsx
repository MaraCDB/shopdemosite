import { useEffect } from 'react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/demo/essential/')({
  component: EssentialHome,
})

const animatedSelector = [
  '.card',
  '.step',
  '.problema__text',
  '.chi-sono__content',
  '.zone__chip',
  '.zone__remote',
]
  .map((selector) => `[data-demo="essential"] ${selector}`)
  .join(', ')

function useScrollAnimations() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 },
    )
    document.querySelectorAll(animatedSelector).forEach((element) => {
      element.classList.add('animate-on-scroll')
      observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])
}

function EssentialHome() {
  useScrollAnimations()

  return (
    <>
      <section className="hero" id="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <h1 className="hero__title">Tasse e scadenze, finalmente sotto controllo.</h1>
            <p className="hero__subtitle">
              Seguiamo dichiarazioni, contabilità e adempimenti di privati, professionisti e piccole
              imprese, così tu puoi dedicarti al tuo lavoro.
            </p>
            <a href="#contatti" className="btn btn--primary">Prenota un incontro</a>
          </div>
          <img
            className="hero__photo"
            src="/resources/essential/hero-photo.webp"
            alt="Due consulenti dello studio esaminano documenti con un cliente"
            width={420}
            height={380}
          />
        </div>
      </section>

      <section className="problema" id="problema">
        <div className="container problema__inner">
          <p className="problema__text">Scadenze, moduli, norme che cambiano ogni anno.</p>
          <p className="problema__text">Ore perse tra carte e dubbi.</p>
          <p className="problema__text problema__text--evidenza">
            Con lo studio giusto, ogni adempimento arriva al momento giusto.
          </p>
        </div>
      </section>

      <section className="servizi" id="servizi">
        <div className="container">
          <h2 className="section-title">I nostri servizi</h2>
          <div className="servizi__grid">
            <article className="card">
              <div className="card__head">
                <div className="card__icon" aria-hidden="true">
                  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="48" height="48">
                    <rect x="6" y="8" width="36" height="26" rx="3" stroke="currentColor" strokeWidth="2.5" fill="none" />
                    <line x1="6" y1="14" x2="42" y2="14" stroke="currentColor" strokeWidth="2.5" />
                    <line x1="18" y1="40" x2="30" y2="40" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="24" y1="34" x2="24" y2="40" stroke="currentColor" strokeWidth="2.5" />
                  </svg>
                </div>
                <a href="#contatti" className="btn btn--primary">
                  Chiedi info
                </a>
              </div>
              <h3 className="card__title">Dichiarazione dei redditi</h3>
              <p className="card__text">
                Prepariamo e inviamo la tua dichiarazione, verificando le spese che puoi portare in
                detrazione. Ti spieghiamo cosa firmi e cosa paghi.
              </p>
            </article>

            <article className="card">
              <div className="card__icon" aria-hidden="true">
                <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="48" height="48">
                  <rect x="8" y="6" width="32" height="36" rx="3" stroke="currentColor" strokeWidth="2.5" fill="none" />
                  <circle cx="24" cy="20" r="6" stroke="currentColor" strokeWidth="2.5" fill="none" />
                  <path d="M16 34c0-4.418 3.582-8 8-8s8 3.582 8 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                </svg>
              </div>
              <h3 className="card__title">Contabilità e bilancio</h3>
              <p className="card__text">
                Teniamo la contabilità della tua attività e prepariamo il bilancio, con resoconti
                chiari per capire come sta andando il tuo lavoro.
              </p>
            </article>

            <article className="card">
              <div className="card__icon" aria-hidden="true">
                <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="48" height="48">
                  <path d="M12 36V18l12-10 12 10v18a2 2 0 01-2 2H14a2 2 0 01-2-2z" stroke="currentColor" strokeWidth="2.5" fill="none" />
                  <path d="M20 38V28h8v10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="card__title">Partita IVA e nuove attività</h3>
              <p className="card__text">
                Ti accompagniamo nell'apertura della partita IVA e nella scelta del regime fiscale
                più adatto, valutando insieme il tuo progetto.
              </p>
            </article>

            <article className="card">
              <div className="card__icon" aria-hidden="true">
                <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="48" height="48">
                  <rect x="8" y="8" width="32" height="32" rx="3" stroke="currentColor" strokeWidth="2.5" fill="none" />
                  <line x1="18" y1="8" x2="18" y2="40" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />
                  <line x1="8" y1="20" x2="40" y2="20" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />
                  <circle cx="30" cy="30" r="5" stroke="currentColor" strokeWidth="2.5" fill="none" />
                </svg>
              </div>
              <h3 className="card__title">Paghe e assistenza</h3>
              <p className="card__text">
                Gestiamo buste paga e contributi dei tuoi collaboratori. Ti assistiamo anche quando
                ricevi un avviso o una cartella.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="metodo" id="metodo">
        <div className="container">
          <h2 className="section-title">Come lavoriamo</h2>
          <div className="metodo__grid">
            <div className="step">
              <span className="step__number">1</span>
              <h3 className="step__title">Primo incontro</h3>
              <p className="step__text">
                Ci racconti la tua situazione e cosa ti serve. Capiamo insieme come possiamo
                aiutarti, senza impegno.
              </p>
            </div>

            <div className="step">
              <span className="step__number">2</span>
              <h3 className="step__title">Analisi dei documenti</h3>
              <p className="step__text">
                Esaminiamo dichiarazioni, contratti e registri già esistenti per avere un quadro
                completo e preciso.
              </p>
            </div>

            <div className="step">
              <span className="step__number">3</span>
              <h3 className="step__title">Piano e scadenze</h3>
              <p className="step__text">
                Prepariamo un calendario con gli adempimenti dell'anno, così sai in anticipo cosa
                serve e quando.
              </p>
            </div>

            <div className="step">
              <span className="step__number">4</span>
              <h3 className="step__title">Assistenza continua</h3>
              <p className="step__text">
                Restiamo il tuo punto di riferimento durante l'anno, per ogni domanda, novità o
                pratica da sbrigare.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="chi-sono" id="lo-studio">
        <div className="container chi-sono__inner">
          <div className="chi-sono__content">
            <h2 className="section-title section-title--left">Lo studio</h2>
            <p>
              <strong>Studio Aurora</strong> è un piccolo studio di commercialisti che segue
              privati, liberi professionisti e piccole imprese del <strong>territorio</strong>:
              artigiani, commercianti, professionisti e famiglie.
            </p>
            <p>
              Ogni cliente ha un referente che conosce la sua situazione e risponde alle sue
              domande, in studio o con un incontro online.
            </p>
            <p>
              Crediamo in un rapporto di fiducia che cresce nel tempo: documenti in ordine,
              scadenze rispettate, nessuna sorpresa.
            </p>
            <p className="chi-sono__evidenza">
              Ti spieghiamo ogni passaggio con parole semplici, perché tu sappia sempre cosa stai
              pagando e perché.
            </p>
            <p>
              Lavoriamo con precisione e riservatezza, e ci teniamo aggiornati sulle norme per
              proporre a ogni cliente la soluzione più adatta.
            </p>
          </div>
        </div>
      </section>

      <section className="zone" id="zone">
        <div className="container zone__inner">
          <h2 className="section-title">Dove siamo</h2>
          <p className="zone__intro">
            Lo studio si trova <strong>in centro città</strong> e segue clienti in città e in
            provincia. Se preferisci, molti incontri si possono fare anche online.
          </p>
          <ul className="zone__list">
            <li className="zone__chip">Città</li>
            <li className="zone__chip">Provincia</li>
            <li className="zone__chip">Comuni limitrofi</li>
            <li className="zone__chip">Incontri online</li>
            <li className="zone__chip zone__chip--muted">su appuntamento</li>
          </ul>
          <p className="zone__remote">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="22" height="22" aria-hidden="true">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
              <path d="M3 12h18M12 3c2.5 2.5 3.5 5.7 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.7-3.5-9s1-6.5 3.5-9z" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
            <span>Abiti lontano dallo studio? Possiamo seguirti con incontri online e documenti condivisi.</span>
          </p>
        </div>
      </section>

      <section className="cta-finale" id="contatti">
        <div className="container cta-finale__inner">
          <h2 className="cta-finale__title">Hai una scadenza in arrivo?</h2>
          <p className="cta-finale__text">
            Contattaci per un primo incontro senza impegno: valutiamo insieme la tua situazione.
            Scrivi a info@studioaurora.example o chiama il +39 000 000 0000.
          </p>
          <a href="#contatti" className="btn btn--primary btn--large">
            Contattaci
          </a>
        </div>
      </section>
    </>
  )
}
