const serviceItems = [
  'Spedizione gratuita da 59 €',
  'Reso entro 30 giorni',
  'Ritiro in negozio alla stazione',
]

export function ServiceBand() {
  return (
    <section className="gold" aria-label="Servizi del negozio">
      <ul className="wrap gold__list">
        {serviceItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}
