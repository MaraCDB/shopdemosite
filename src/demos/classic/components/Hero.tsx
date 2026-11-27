import { Link } from '@tanstack/react-router'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__text">
        <h1 id="hero-title">Capi scelti con cura, per ogni stagione.</h1>
        <p>
          Giacche, accessori, scarpe e borse selezionati uno a uno. Passa a provarli in negozio o
          ordinali online.
        </p>
        <div className="btns">
          <Link to="/demo/classic/products" className="btn">
            Scopri i prodotti
          </Link>
          <Link to="/demo/classic/contact" className="btn btn--ghost">
            Vieni a trovarci
          </Link>
        </div>
      </div>
      <div className="hero__photo">
        <img src="/resources/shop3.png" alt="Interno del negozio" width={1648} height={640} />
        <div className="hero__tag">
          <b>Stazione FS di Rovereto</b>
          Lun–Ven 9:00–18:00
        </div>
      </div>
    </section>
  )
}
