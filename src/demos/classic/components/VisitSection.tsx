import { Link } from '@tanstack/react-router'

export function VisitSection() {
  return (
    <section className="visit" aria-labelledby="visit-title">
      <img
        src="/resources/shop1.png"
        alt="Il negozio"
        width={1648}
        height={640}
        loading="lazy"
      />
      <div className="visit__text">
        <h2 className="home-heading" id="visit-title">
          Vieni a trovarci
        </h2>
        <p>
          Stazione FS di Rovereto, dal lunedì al venerdì dalle 9:00 alle 18:00. Per un consiglio
          sulla taglia scrivici su WhatsApp.
        </p>
        <div className="btns">
          <Link to="/demo/classic/contact" className="btn">
            Contatti
          </Link>
        </div>
      </div>
    </section>
  )
}
