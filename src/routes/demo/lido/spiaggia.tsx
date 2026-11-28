import { Link, createFileRoute } from '@tanstack/react-router'
import { LidoPhoto } from '../../../demos/lido/components/LidoPhoto'
import { PriceTable } from '../../../demos/lido/components/PriceTable'
import { beachRules, beachServices } from '../../../demos/lido/data/beach'

export const Route = createFileRoute('/demo/lido/spiaggia')({
  component: LidoBeachPage,
})

function LidoBeachPage() {
  return (
    <>
      <section className="lido-section">
        <div className="lido-container lido-split">
          <div>
            <span className="lido-kicker">La spiaggia</span>
            <h1 className="lido-title">Sabbia fine, sei file di ombrelloni</h1>
            <p className="lido-lead">
              Quarantotto ombrelloni in sei file, a due passi dall’acqua. Scegli la prima fila per stare in riva
              o le file centrali per un po’ più di quiete: ogni posto ha i suoi lettini e il servizio dal bar.
            </p>
            <Link to="/demo/lido/prenota" search={{}} className="lido-btn">
              Prenota l’ombrellone
            </Link>
          </div>
          <LidoPhoto
            name="spiaggia-lettini"
            alt="Lettini e ombrelloni sulla spiaggia del Lido Maredolce"
            height={896}
            sizes="(max-width: 820px) 100vw, 540px"
            className="lido-photo lido-split__photo"
            eager
          />
        </div>
      </section>

      <section className="lido-section lido-section--white">
        <div className="lido-container">
          <span className="lido-kicker">Cosa trovi</span>
          <h2 className="lido-title">I servizi</h2>
          <ul className="lido-services">
            {beachServices.map(({ icon: Icon, title, text }) => (
              <li key={title} className="lido-service">
                <Icon className="lido-service__icon" aria-hidden="true" size={28} />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="lido-section" id="listino">
        <div className="lido-container">
          <span className="lido-kicker">Prezzi al giorno</span>
          <h2 className="lido-title">Listino</h2>
          <PriceTable />
        </div>
      </section>

      <section className="lido-section lido-section--white">
        <div className="lido-container lido-split">
          <LidoPhoto
            name="spiaggia-servizi"
            alt="Cabine e docce dello stabilimento"
            height={805}
            sizes="(max-width: 820px) 100vw, 540px"
            className="lido-photo lido-split__photo"
          />
          <div>
            <span className="lido-kicker">Vivere bene la spiaggia</span>
            <h2 className="lido-title">Regole in breve</h2>
            <ul className="lido-rules">
              {beachRules.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
            <Link to="/demo/lido/prenota" search={{}} className="lido-btn lido-btn--dark">
              Prenota l’ombrellone
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
