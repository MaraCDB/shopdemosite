import { useState } from 'react'
import type { FormEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { MessageCircle } from 'lucide-react'
import { natureProducts } from '@/demos/nature/data/products'
import { AVAILABILITY_MESSAGE, whatsappLink } from '@/demos/nature/contact'

export const Route = createFileRoute('/demo/nature/ordina')({
  component: NatureOrder,
})

const pickupSlots = ['8:30–10:00', '10:00–12:00', '15:00–17:00', '17:00–19:00']

const quantityOptions = [
  { value: 0, label: '0' },
  { value: 1, label: '1' },
  { value: 2, label: '2' },
  { value: 3, label: '3' },
  { value: 4, label: '4+' },
]

interface SheetOrder {
  rowNumber: number
  receivedAt: string
  name: string
  phone: string
  quantities: Record<string, number>
  pickupDay: string
  slotIndex: number
  isNew: boolean
}

const sheetOrders: Array<SheetOrder> = [
  {
    rowNumber: 2,
    receivedAt: '25/11/2026 18:42',
    name: 'Giulia Fittizi',
    phone: '000 000 0001',
    quantities: { 'miele-montagna': 1, 'olio-evo': 2, 'pasta-grani': 1 },
    pickupDay: '27/11/2026',
    slotIndex: 0,
    isNew: false,
  },
  {
    rowNumber: 3,
    receivedAt: '26/11/2026 09:15',
    name: 'Marco Esempio',
    phone: '000 000 0002',
    quantities: { 'formaggio-malga': 1, 'sottolio-ortaggi': 3 },
    pickupDay: '27/11/2026',
    slotIndex: 3,
    isNew: false,
  },
  {
    rowNumber: 4,
    receivedAt: '26/11/2026 11:03',
    name: 'Anna Demo',
    phone: '000 000 0003',
    quantities: { 'miele-montagna': 2, 'olio-evo': 1, confettura: 1 },
    pickupDay: '28/11/2026',
    slotIndex: 1,
    isNew: true,
  },
]

const newestOrder = sheetOrders.find((order) => order.isNew) ?? sheetOrders[sheetOrders.length - 1]
const emptySheetRowNumber = sheetOrders[sheetOrders.length - 1].rowNumber + 1
const sheetFixedHeaders = ['Informazioni cronologiche', 'Nome e cognome', 'Telefono']
const sheetProductHeaders = natureProducts.map((product) => product.name.split(' ')[0])
const sheetHeaders = [...sheetFixedHeaders, ...sheetProductHeaders, 'Ritiro', 'Fascia']
const sheetColumnLetters = sheetHeaders.map((_, index) => String.fromCharCode(65 + index))
const emptySheetCells = Array.from({ length: sheetHeaders.length }, (_, index) => index)

function NatureOrder() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="nature-order">
      <h1 className="nature-order-title">Ordina e ritira in bottega</h1>
      <p className="nature-order-intro">
        Niente carrello e niente pagamenti online: scrivi, scegli e passi a ritirare.
      </p>

      <ol className="nature-order-steps" role="list">
        <li className="nature-order-step">
          <span className="nature-order-step-number" aria-hidden="true">01</span>
          <h2 className="nature-order-step-title">Scrivici su WhatsApp</h2>
          <p className="nature-order-step-text">
            Chiedi cosa c'è oggi: ti rispondiamo con la disponibilità del giorno.
          </p>
          <a
            className="nature-wa-button"
            href={whatsappLink(AVAILABILITY_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle aria-hidden="true" size={20} />
            Chiedi la disponibilità di oggi
          </a>
        </li>
        <li className="nature-order-step">
          <span className="nature-order-step-number" aria-hidden="true">02</span>
          <h2 className="nature-order-step-title">Ricevi il modulo d'ordine</h2>
          <p className="nature-order-step-text">
            Ti mandiamo il link a un modulo semplice: prodotti, quantità e orario di ritiro.
          </p>
        </li>
        <li className="nature-order-step">
          <span className="nature-order-step-number" aria-hidden="true">03</span>
          <h2 className="nature-order-step-title">Ritira in bottega</h2>
          <p className="nature-order-step-text">
            L'ordine arriva già pronto nel nostro foglio: lo prepariamo e ti aspetta alla cassa.
          </p>
        </li>
      </ol>

      <div className="nature-duo">
        <section aria-labelledby="nature-duo-form-title">
          <div className="nature-duo-head">
            <span className="nature-duo-label">Lato cliente</span>
            <h2 id="nature-duo-form-title" className="nature-duo-title">Il cliente compila il modulo</h2>
          </div>
          <p className="nature-duo-note">
            Apre il link dal messaggio WhatsApp, sul telefono. Nessun account, nessun pagamento.
          </p>
          <span className="nature-duo-tag">Anteprima: modulo dimostrativo, non invia nulla</span>

          <form
            className="nature-gform"
            aria-label="Anteprima del modulo d'ordine"
            noValidate
            onSubmit={handleSubmit}
            onReset={() => setSubmitted(false)}
          >
            <img
              className="nature-gform-banner"
              src="/resources/nature/hero-prodotti-960.webp"
              srcSet="/resources/nature/hero-prodotti-960.webp 960w, /resources/nature/hero-prodotti-1584.webp 1584w"
              sizes="(min-width: 900px) 440px, 100vw"
              width="960"
              height="373"
              alt="Prodotti della bottega"
              loading="lazy"
              decoding="async"
            />

            <div className="nature-gform-card nature-gform-title-card">
              <h3 className="nature-gform-title">Ordine — Bottega Nature</h3>
              <p className="nature-gform-description">
                Scegli i prodotti e quando passi a ritirarli. Ti confermiamo l'ordine su WhatsApp entro un'ora.
              </p>
              <hr className="nature-gform-divider" />
              <span className="nature-gform-required-note">
                <span aria-hidden="true">*</span> Indica una domanda obbligatoria
              </span>
            </div>

            <div className="nature-gform-card">
              <label className="nature-gform-question" htmlFor="order-name">
                Nome e cognome <span className="nature-gform-required" aria-hidden="true">*</span>
              </label>
              <input
                id="order-name"
                className="nature-gform-input"
                name="name"
                type="text"
                autoComplete="name"
                aria-required="true"
                placeholder="La tua risposta"
              />
            </div>

            <div className="nature-gform-card">
              <label className="nature-gform-question" htmlFor="order-phone">
                Telefono <span className="nature-gform-required" aria-hidden="true">*</span>
              </label>
              <input
                id="order-phone"
                className="nature-gform-input"
                name="phone"
                type="tel"
                autoComplete="tel"
                aria-required="true"
                placeholder="La tua risposta"
              />
            </div>

            <fieldset className="nature-gform-card nature-gform-fieldset">
              <legend className="nature-gform-question">
                Quanti ne vuoi? <span className="nature-gform-required" aria-hidden="true">*</span>
              </legend>
              <table className="nature-gform-grid">
                <thead>
                  <tr>
                    <td />
                    {quantityOptions.map((option) => (
                      <th key={option.value} scope="col">{option.label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {natureProducts.map((product) => (
                    <tr key={product.id}>
                      <th scope="row">{product.name}</th>
                      {quantityOptions.map((option) => (
                        <td key={option.value}>
                          <input
                            className="nature-gform-radio"
                            type="radio"
                            name={`qty-${product.id}`}
                            value={option.value}
                            defaultChecked={(newestOrder.quantities[product.id] ?? 0) === option.value}
                            required
                            aria-label={`${product.name}: ${option.label}`}
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </fieldset>

            <div className="nature-gform-card">
              <label className="nature-gform-question" htmlFor="order-day">
                Giorno di ritiro <span className="nature-gform-required" aria-hidden="true">*</span>
              </label>
              <input
                id="order-day"
                className="nature-gform-input"
                name="pickupDay"
                type="date"
                aria-required="true"
              />
            </div>

            <fieldset className="nature-gform-card nature-gform-fieldset">
              <legend className="nature-gform-question">
                Fascia oraria <span className="nature-gform-required" aria-hidden="true">*</span>
              </legend>
              {pickupSlots.map((slot, slotIndex) => (
                <label key={slot} className="nature-gform-choice">
                  <input
                    className="nature-gform-radio"
                    type="radio"
                    name="pickupSlot"
                    value={slot}
                    defaultChecked={slotIndex === newestOrder.slotIndex}
                    required
                  />
                  {slot}
                </label>
              ))}
            </fieldset>

            <div className="nature-gform-card">
              <label className="nature-gform-question" htmlFor="order-notes">Note</label>
              <textarea
                id="order-notes"
                className="nature-gform-input nature-gform-input-wide"
                name="notes"
                rows={1}
                placeholder="La tua risposta"
              />
            </div>

            <div className="nature-gform-actions">
              <button type="submit" className="nature-gform-submit">Invia</button>
              <button type="reset" className="nature-gform-reset">Cancella modulo</button>
            </div>
            <p role="status" className="nature-gform-status">
              {submitted ? "Anteprima: in un modulo vero l'ordine arriverebbe nel foglio qui accanto." : ''}
            </p>
            <p className="nature-gform-footer">Modulo d'esempio: dati fittizi.</p>
          </form>
        </section>

        <section className="nature-duo-sheet" aria-labelledby="nature-duo-sheet-title">
          <div className="nature-duo-head">
            <span className="nature-duo-label">Lato negozio</span>
            <h2 id="nature-duo-sheet-title" className="nature-duo-title">Tu ricevi l'ordine nel foglio</h2>
          </div>
          <p className="nature-duo-note">
            Ogni invio diventa una riga, già in ordine. Lo apri dal computer o dal telefono.
          </p>

          <div className="nature-sheet" role="group" aria-label="Anteprima del foglio delle risposte">
            <div className="nature-sheet-window-bar" aria-hidden="true">
              <span className="nature-sheet-dot" />
              <span className="nature-sheet-dot" />
              <span className="nature-sheet-dot" />
              <span className="nature-sheet-url">Ordini Bottega Nature (risposte)</span>
            </div>
            <div className="nature-sheet-top">
              <span className="nature-sheet-icon" aria-hidden="true" />
              <div>
                <div className="nature-sheet-name">Ordini Bottega Nature (risposte)</div>
                <div className="nature-sheet-sub">Collegato al modulo · aggiornato in tempo reale</div>
              </div>
            </div>
            <div className="nature-sheet-formula" aria-hidden="true">
              <span>fx</span>
              <span>{sheetHeaders[0]}</span>
            </div>
            <div
              className="nature-sheet-scroll"
              role="region"
              tabIndex={0}
              aria-label="Foglio delle risposte, scorri in orizzontale"
            >
              <table className="nature-sheet-cells">
                <caption className="nature-sheet-caption">Ordini Bottega Nature (risposte)</caption>
                <thead>
                  <tr className="nature-sheet-letters" aria-hidden="true">
                    <th />
                    {sheetColumnLetters.map((letter) => (
                      <th key={letter}>{letter}</th>
                    ))}
                  </tr>
                  <tr className="nature-sheet-header">
                    <th scope="row" className="nature-sheet-row-number">1</th>
                    {sheetHeaders.map((header) => (
                      <th key={header} scope="col">{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sheetOrders.map((order) => (
                    <tr key={order.rowNumber} className={order.isNew ? 'nature-sheet-new' : undefined}>
                      <th scope="row" className="nature-sheet-row-number">{order.rowNumber}</th>
                      <td>{order.receivedAt}</td>
                      <td>{order.name}</td>
                      <td>{order.phone}</td>
                      {natureProducts.map((product) => (
                        <td key={product.id} className="nature-sheet-number">{order.quantities[product.id] ?? 0}</td>
                      ))}
                      <td>{order.pickupDay}</td>
                      <td>{pickupSlots[order.slotIndex]}</td>
                    </tr>
                  ))}
                  <tr>
                    <th scope="row" className="nature-sheet-row-number">{emptySheetRowNumber}</th>
                    {emptySheetCells.map((cellIndex) => (
                      <td key={cellIndex} />
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="nature-sheet-tabs" aria-hidden="true">
              <span className="nature-sheet-tab nature-sheet-tab-active">Risposte del modulo 1</span>
              <span className="nature-sheet-tab">Da preparare</span>
            </div>
          </div>

          <p className="nature-sheet-bubble">
            <b>Riga {newestOrder.rowNumber}, appena arrivata:</b> è l'ordine compilato qui a fianco. Il foglio si
            ordina per giorno di ritiro, e sabato mattina sai già cosa preparare.
          </p>
        </section>
      </div>
    </div>
  )
}
