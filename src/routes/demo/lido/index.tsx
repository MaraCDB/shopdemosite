import { createFileRoute, Link } from '@tanstack/react-router'
import { HeroBookingBar } from '@/demos/lido/components/HeroBookingBar'
import { HeroMedia } from '@/demos/lido/components/HeroMedia'
import { LidoPhoto } from '@/demos/lido/components/LidoPhoto'
import { SeasonStrip } from '@/demos/lido/components/SeasonStrip'
import { lidoContact } from '@/demos/lido/contact'
import { formatMenuPrice, menuHighlights } from '@/demos/lido/data/menu'
import { lidoHours } from '@/demos/lido/hours'

export const Route = createFileRoute('/demo/lido/')({
  component: LidoHomePage,
})

const CARD_PHOTO_SIZES = '(min-width: 900px) 360px, (min-width: 600px) 50vw, 100vw'

const barEveningHours = lidoHours.find((entry) => entry.label === 'Bar venerdì e sabato')

function LidoHomePage() {
  return (
    <>
      <section className="lido-hero">
        <HeroMedia />
        <HeroBookingBar />
      </section>

      <SeasonStrip />

      <section className="lido-section">
        <div className="lido-container">
          <span className="lido-kicker">Tutto in un posto</span>
          <h2 className="lido-title">Spiaggia, bar e cucina</h2>
          <p className="lido-lead">
            Ombrellone in prima fila, colazione al bancone e pranzo in veranda, a due passi dall&apos;acqua.
          </p>
          <div className="lido-cards">
            <article className="lido-card">
              <LidoPhoto
                name="spiaggia-prima-fila"
                alt="Ombrelloni in prima fila sulla spiaggia"
                height={805}
                sizes={CARD_PHOTO_SIZES}
                className="lido-photo lido-card__photo"
              />
              <div className="lido-card__body">
                <h3>La spiaggia</h3>
                <p>Ombrelloni e lettini, docce calde, cabine e bagnino tutto il giorno.</p>
                <Link to="/demo/lido/spiaggia" className="lido-card__link">
                  Listino e prenotazione →
                </Link>
              </div>
            </article>
            <article className="lido-card">
              <LidoPhoto
                name="bar-bancone"
                alt="Il bancone del bar"
                height={805}
                sizes={CARD_PHOTO_SIZES}
                className="lido-photo lido-card__photo"
              />
              <div className="lido-card__body">
                <h3>Il bar</h3>
                <p>Dalla colazione al cocktail, anche servito all&apos;ombrellone.</p>
                <Link to="/demo/lido/bar-ristorante" className="lido-card__link">
                  Scopri il bar →
                </Link>
              </div>
            </article>
            <article className="lido-card">
              <LidoPhoto
                name="piatto-vongole"
                alt="Piatto di spaghetti alle vongole"
                height={896}
                sizes={CARD_PHOTO_SIZES}
                className="lido-photo lido-card__photo"
              />
              <div className="lido-card__body">
                <h3>Il ristorante</h3>
                <p>Pranzo in veranda con piatti di mare semplici e freschi.</p>
                <Link to="/demo/lido/bar-ristorante" hash="tavolo" className="lido-card__link">
                  Prenota un tavolo →
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="lido-aperitivo">
        <LidoPhoto
          name="aperitivo-tramonto"
          alt=""
          height={670}
          sizes="100vw"
          className="lido-photo lido-aperitivo__photo"
        />
        <div className="lido-container lido-aperitivo__content">
          <span className="lido-aperitivo__kicker">VENERDÌ E SABATO</span>
          <h2 className="lido-aperitivo__title">Aperitivo al tramonto</h2>
          <p>
            Spritz, stuzzichini e DJ set con i piedi nella sabbia.
            {barEveningHours && ` ${barEveningHours.label}: ${barEveningHours.value}.`}
          </p>
          <a className="lido-btn" href={lidoContact.whatsappUrl} target="_blank" rel="noopener noreferrer">
            Scrivici su WhatsApp
          </a>
        </div>
      </section>

      <section className="lido-section">
        <div className="lido-container lido-menu-block">
          <LidoPhoto
            name="menu"
            alt="Il menu del Lido Maredolce"
            width={864}
            height={1152}
            sizes="(min-width: 900px) 420px, 80vw"
            className="lido-photo lido-menu-block__photo"
          />
          <div>
            <span className="lido-kicker">Dal menu</span>
            <h2 className="lido-title">A pranzo in riva al mare</h2>
            <ul className="lido-menu-block__list">
              {menuHighlights.map((item) => (
                <li key={item.name}>
                  <div>
                    <strong>{item.name}</strong>
                    {item.description && <span>{item.description}</span>}
                  </div>
                  <strong>{formatMenuPrice(item.price)}</strong>
                </li>
              ))}
            </ul>
            <Link to="/demo/lido/bar-ristorante" hash="menu" className="lido-btn lido-btn--dark">
              Sfoglia il menu
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
