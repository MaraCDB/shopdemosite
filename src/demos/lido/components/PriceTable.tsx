import { PRICE_PERIODS, buildPriceNote, buildPriceRows, formatEuro } from '../data/priceList'

/** Daily price list of the two-sunbed umbrella by zone and period, with the notes on other spot types. */
export function PriceTable() {
  const priceRows = buildPriceRows()

  return (
    <div className="lido-prices">
      <div className="lido-prices__scroll">
        <table className="lido-prices__table">
          <caption>Listino giornaliero, ombrellone + 2 lettini</caption>
          <thead>
            <tr>
              <th scope="col">Zona</th>
              {PRICE_PERIODS.map((period) => (
                <th key={period.id} scope="col">
                  {period.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {priceRows.map((row) => (
              <tr key={row.zoneId}>
                <th scope="row">
                  {row.label}
                  <span>{row.rows === '1' ? 'fila 1' : `file ${row.rows}`}</span>
                </th>
                {row.prices.map((entry) => (
                  <td key={entry.period}>{formatEuro(entry.price)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="lido-prices__note">{buildPriceNote()}</p>
      <p className="lido-prices__note">Abbonamenti settimanali e stagionali su richiesta.</p>
    </div>
  )
}
