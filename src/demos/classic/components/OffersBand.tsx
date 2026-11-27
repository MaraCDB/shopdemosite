import offers from '@/demos/classic/data/offers'

interface OfferHighlight {
  figure: string
  title: string
  text: string
}

const offerHighlights: Record<string, OfferHighlight> = {
  SPRING20: {
    figure: '-20%',
    title: 'Saldi di primavera',
    text: 'Su tutto il catalogo, fino a fine mese.',
  },
  B2G1FREE: {
    figure: '3x2',
    title: 'Prendi 3, paghi 2',
    text: 'Il terzo è gratis, combina come vuoi.',
  },
  NEWTEN: {
    figure: '-10%',
    title: 'Anteprima nuovi arrivi',
    text: 'Primo accesso alla nuova collezione.',
  },
}

export function OffersBand() {
  return (
    <section className="offers" aria-label="Offerte in corso">
      <div className="wrap offers__grid">
        {offers.flatMap((offer) => {
          const highlight = offer.voucherCode ? offerHighlights[offer.voucherCode] : undefined
          return highlight
            ? [
                <div className="offer" key={offer.id}>
                  <div className="offer__figure">{highlight.figure}</div>
                  <h3>{highlight.title}</h3>
                  <p>{highlight.text}</p>
                  <span className="code">{offer.voucherCode}</span>
                </div>,
              ]
            : []
        })}
      </div>
    </section>
  )
}
