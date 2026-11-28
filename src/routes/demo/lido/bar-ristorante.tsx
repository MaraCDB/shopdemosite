import { createFileRoute } from '@tanstack/react-router'
import { LidoPhoto } from '@/demos/lido/components/LidoPhoto'
import { MenuList } from '@/demos/lido/components/MenuList'
import { TableBookingForm } from '@/demos/lido/components/TableBookingForm'
import { lidoHours } from '@/demos/lido/hours'

export const Route = createFileRoute('/demo/lido/bar-ristorante')({
  component: LidoBarRestaurantPage,
})

const barHours = lidoHours.find((entry) => entry.label === 'Bar')
const barEveningHours = lidoHours.find((entry) => entry.label === 'Bar venerdì e sabato')
const restaurantHours = lidoHours.find((entry) => entry.label === 'Ristorante')

function LidoBarRestaurantPage() {
  return (
    <>
      <section className="lido-section">
        <div className="lido-container">
          <span className="lido-kicker">Il bar</span>
          <h1 className="lido-title">Dalla colazione al caffè del pomeriggio</h1>
          <p className="lido-lead">
            Cornetti caldi, cappuccino e spremute al bancone fin dal mattino, poi caffè, gelati e bibite fresche
            per tutto il giorno.
          </p>
          <ul className="lido-hours">
            {[barHours, barEveningHours].map(
              (entry) =>
                entry && (
                  <li key={entry.label}>
                    <strong>{entry.label}</strong> {entry.value}
                  </li>
                ),
            )}
          </ul>
          <div className="lido-gallery">
            <LidoPhoto
              name="bar-colazione"
              alt="Colazione con cornetto e cappuccino al bar"
              height={896}
              sizes="(max-width: 820px) 100vw, 540px"
              className="lido-photo lido-gallery__photo"
              eager
            />
            <LidoPhoto
              name="bar-bancone"
              alt="Il bancone del bar"
              height={805}
              sizes="(max-width: 820px) 100vw, 540px"
              className="lido-photo lido-gallery__photo"
            />
          </div>
        </div>
      </section>

      <section className="lido-section lido-section--white">
        <div className="lido-container">
          <span className="lido-kicker">Il ristorante</span>
          <h2 className="lido-title">Pranzo in veranda</h2>
          <p className="lido-lead">
            Piatti di mare semplici e freschi, serviti nella veranda all’ombra. Spaghetti alle vongole, frittura di
            paranza e insalate leggere.
            {restaurantHours && ` ${restaurantHours.label}: ${restaurantHours.value}.`}
          </p>
          <div className="lido-gallery lido-gallery--three">
            <LidoPhoto
              name="ristorante-veranda"
              alt="La veranda del ristorante"
              height={805}
              sizes="(max-width: 820px) 100vw, 360px"
              className="lido-photo lido-gallery__photo"
            />
            <LidoPhoto
              name="piatto-frittura"
              alt="Frittura di paranza nel cono"
              height={896}
              sizes="(max-width: 820px) 100vw, 360px"
              className="lido-photo lido-gallery__photo"
            />
            <LidoPhoto
              name="piatto-insalata"
              alt="Insalata Maredolce con tonno e olive"
              height={896}
              sizes="(max-width: 820px) 100vw, 360px"
              className="lido-photo lido-gallery__photo"
            />
          </div>
        </div>
      </section>

      <section className="lido-section">
        <div className="lido-container">
          <span className="lido-kicker">Venerdì e sabato</span>
          <h2 className="lido-title">Aperitivo al tramonto</h2>
          <p className="lido-lead">
            Spritz, stuzzichini e DJ set con i piedi nella sabbia.
            {barEveningHours && ` ${barEveningHours.label}: ${barEveningHours.value}.`}
          </p>
          <div className="lido-gallery">
            <LidoPhoto
              name="aperitivo-tramonto"
              alt="Aperitivo al tramonto"
              height={670}
              sizes="(max-width: 820px) 100vw, 540px"
              className="lido-photo lido-gallery__photo"
            />
            <LidoPhoto
              name="bar-cocktail"
              alt="Cocktail del bar"
              height={896}
              sizes="(max-width: 820px) 100vw, 540px"
              className="lido-photo lido-gallery__photo"
            />
          </div>
        </div>
      </section>

      <section className="lido-section lido-section--white" id="menu">
        <div className="lido-container lido-menu-block lido-menu-block--full">
          <LidoPhoto
            name="menu"
            alt="Il menu del Lido Maredolce"
            width={864}
            height={1152}
            sizes="(min-width: 900px) 420px, 80vw"
            className="lido-photo lido-menu-block__photo"
          />
          <div>
            <span className="lido-kicker">Il menu</span>
            <h2 className="lido-title">Dal bancone alla veranda</h2>
            <MenuList />
          </div>
        </div>
      </section>

      <section className="lido-section lido-table-section" id="tavolo">
        <div className="lido-container">
          <span className="lido-kicker">Prenota</span>
          <h2 className="lido-title">Prenota un tavolo</h2>
          <p className="lido-lead">Scegli giorno, ora e numero di persone: ti aspettiamo in veranda.</p>
          <TableBookingForm />
        </div>
      </section>
    </>
  )
}
