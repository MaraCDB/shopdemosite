import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'

const requiredFields = ['nome', 'tel', 'email', 'data', 'ora', 'pers']
const lunchAndDinnerTimes = ['12:30', '13:00', '13:30', '19:30', '20:00', '20:30', '21:00']
const partySizes = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']

type Confirmation = { title: string; summary: string }

function todayIsoDate() {
  const now = new Date()
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset())
  return now.toISOString().slice(0, 10)
}

/** Demo table booking form: validates the required fields and shows a confirmation without sending data. */
export function BookingForm() {
  const [minimumDate, setMinimumDate] = useState<string>()
  const [errorMessage, setErrorMessage] = useState('')
  const [confirmation, setConfirmation] = useState<Confirmation>()

  useEffect(() => setMinimumDate(todayIsoDate()), [])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const valueOf = (name: string) => String(formData.get(name) ?? '').trim()
    if (requiredFields.some((name) => !valueOf(name))) {
      setErrorMessage('Compila nome, telefono, email, data, ora e persone.')
      return
    }
    const people = valueOf('pers')
    const when = new Date(`${valueOf('data')}T12:00:00`).toLocaleDateString('it-IT', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    })
    setConfirmation({
      title: `Grazie ${valueOf('nome').split(' ')[0]}, richiesta ricevuta`,
      summary: `Tavolo per ${people}${people === '1' ? ' persona' : ' persone'}, ${when} alle ${valueOf('ora')}. Ti confermiamo entro due ore.`,
    })
  }

  return (
    <form className="book-form" id="bookForm" noValidate onSubmit={handleSubmit}>
      {confirmation ? (
        <div className="confirm" role="status">
          <h3>{confirmation.title}</h3>
          <p>{confirmation.summary}</p>
          <p>Questa è una demo: nessun dato è stato inviato.</p>
        </div>
      ) : (
        <>
          <div className="field">
            <label htmlFor="f-nome">Nome e cognome</label>
            <input id="f-nome" name="nome" type="text" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="f-tel">Telefono</label>
            <input id="f-tel" name="tel" type="tel" autoComplete="tel" required />
          </div>
          <div className="field full">
            <label htmlFor="f-email">Email</label>
            <input id="f-email" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="field">
            <label htmlFor="f-data">Data</label>
            <input id="f-data" name="data" type="date" min={minimumDate} required />
          </div>
          <div className="field">
            <label htmlFor="f-ora">Ora</label>
            <select id="f-ora" name="ora" required defaultValue="">
              <option value="">Scegli</option>
              {lunchAndDinnerTimes.map((time) => (
                <option key={time}>{time}</option>
              ))}
            </select>
          </div>
          <div className="field full">
            <label htmlFor="f-pers">Persone</label>
            <select id="f-pers" name="pers" required defaultValue="">
              <option value="">Scegli</option>
              {partySizes.map((size) => (
                <option key={size}>{size}</option>
              ))}
            </select>
          </div>
          <div className="field full">
            <label htmlFor="f-note">Note (allergie, seggiolone, ricorrenze)</label>
            <textarea id="f-note" name="note"></textarea>
          </div>
          <div className="form-foot">
            <button className="btn" type="submit">
              Invia richiesta
            </button>
            <small id="formErr" role="alert">
              {errorMessage}
            </small>
          </div>
        </>
      )}
    </form>
  )
}
