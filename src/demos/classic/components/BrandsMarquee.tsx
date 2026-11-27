const brands = [
  'Nordlane',
  'Casa Tessile',
  'Maison Alba',
  'Vettore',
  'Lana & Filo',
  'Atelier Nove',
  'Boscaro',
  'Terre Alte',
]

export function BrandsMarquee() {
  return (
    <section className="brands" aria-label="I nostri marchi">
      <div className="brands__track">
        <ul className="brands__group">
          {brands.map((brand) => (
            <li key={brand}>{brand}</li>
          ))}
        </ul>
        <ul className="brands__group" aria-hidden="true">
          {brands.map((brand) => (
            <li key={brand}>{brand}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
