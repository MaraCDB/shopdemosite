import { useState } from 'react'
import type { FormEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { MessageCircle } from 'lucide-react'
import { natureProducts } from '@/demos/nature/data/products'
import { NaturePhoto } from '@/demos/nature/components/NaturePhoto'
import { AVAILABILITY_MESSAGE, whatsappLink } from '@/demos/nature/contact'

export const Route = createFileRoute('/demo/nature/ordina')({
  component: NatureOrder,
})

const pickupSlots = ['8:30–10:00', '10:00–12:00', '15:00–17:00', '17:00–19:00']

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
            L'ordine arriva già in ordine nel nostro foglio: lo prepariamo e ti aspetta alla cassa.
          </p>
        </li>
      </ol>

      <div className="nature-order-card">
        <p className="nature-order-card-label">Anteprima: così lo riceve il negoziante</p>
        <form className="nature-order-form" onSubmit={handleSubmit}>
          <div className="nature-order-field">
            <label htmlFor="order-name">Nome</label>
            <input id="order-name" name="name" type="text" autoComplete="name" />
          </div>
          <div className="nature-order-field">
            <label htmlFor="order-phone">Telefono</label>
            <input id="order-phone" name="phone" type="tel" autoComplete="tel" />
          </div>

          <fieldset className="nature-order-fieldset">
            <legend className="nature-order-legend">Prodotti e quantità</legend>
            <ul className="nature-order-products">
              {natureProducts.map((product) => (
                <li key={product.id} className="nature-order-product">
                  <NaturePhoto
                    src={product.image}
                    alt=""
                    height={product.imageHeight}
                    sizes="56px"
                    className="nature-order-thumb"
                  />
                  <label htmlFor={`order-qty-${product.id}`} className="nature-order-product-name">
                    {product.name}
                  </label>
                  <input
                    id={`order-qty-${product.id}`}
                    className="nature-order-qty"
                    name={`qty-${product.id}`}
                    type="number"
                    min="0"
                    max="20"
                    defaultValue={0}
                    aria-label={`Quantità di ${product.name}`}
                  />
                </li>
              ))}
            </ul>
          </fieldset>

          <div className="nature-order-field">
            <label htmlFor="order-date">Giorno di ritiro</label>
            <input id="order-date" name="pickupDate" type="date" />
          </div>
          <div className="nature-order-field">
            <label htmlFor="order-slot">Fascia oraria</label>
            <select id="order-slot" name="pickupSlot" defaultValue={pickupSlots[0]}>
              {pickupSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
          <div className="nature-order-field">
            <label htmlFor="order-notes">Note</label>
            <textarea id="order-notes" name="notes" rows={3} />
          </div>

          <button type="submit" className="nature-order-submit">
            Invia ordine
          </button>
          <p role="status" className="nature-order-status">
            {submitted ? "Questa è un'anteprima: nessun ordine è stato inviato." : ''}
          </p>
        </form>
      </div>
    </div>
  )
}
