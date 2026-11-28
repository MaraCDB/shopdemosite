import { useState } from 'react'
import type { FormEvent } from 'react'
import { bookableRange, firstBookableDate } from '../booking/season'
import type { IsoDate } from '../booking/season'
import {
  PARTY_SIZES,
  TABLE_TIMES,
  buildTableConfirmation,
  findInvalidFields,
} from '../booking/tableBooking'
import type { TableBookingField } from '../booking/tableBooking'
import { useTodayIsoDate } from '../useTodayIsoDate'

/** Table request form: validates the fields and shows a confirmation, without sending any data. */
export function TableBookingForm() {
  const today = useTodayIsoDate()
  const [chosenDate, setChosenDate] = useState<IsoDate>()
  const [time, setTime] = useState(TABLE_TIMES[0])
  const [partySize, setPartySize] = useState(2)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [invalidFields, setInvalidFields] = useState<TableBookingField[]>([])
  const [confirmation, setConfirmation] = useState<{ name: string; sentence: string }>()

  const range = today ? bookableRange(today) : undefined
  const dateValue = today ? (chosenDate ?? firstBookableDate(today)) : ''

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!today) return
    const invalid = findInvalidFields({ date: dateValue, name, phone, today })
    setInvalidFields(invalid)
    setConfirmation(
      invalid.length === 0
        ? { name: name.trim(), sentence: buildTableConfirmation(dateValue, time, partySize) }
        : undefined,
    )
  }

  return (
    <form className="lido-table-form" onSubmit={handleSubmit} noValidate>
      <div className="lido-table-form__grid">
        <label className="lido-bookbar__field">
          <span>Giorno</span>
          <input
            type="date"
            value={dateValue}
            min={range?.min}
            max={range?.max}
            disabled={!today}
            aria-invalid={invalidFields.includes('date')}
            onChange={(event) => setChosenDate(event.target.value)}
          />
        </label>
        <label className="lido-bookbar__field">
          <span>Ora</span>
          <select value={time} onChange={(event) => setTime(event.target.value)}>
            {TABLE_TIMES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="lido-bookbar__field">
          <span>Persone</span>
          <select value={partySize} onChange={(event) => setPartySize(Number(event.target.value))}>
            {PARTY_SIZES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="lido-bookbar__field">
          <span>Nome</span>
          <input
            type="text"
            value={name}
            autoComplete="name"
            aria-invalid={invalidFields.includes('name')}
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <label className="lido-bookbar__field">
          <span>Telefono</span>
          <input
            type="tel"
            value={phone}
            autoComplete="tel"
            aria-invalid={invalidFields.includes('phone')}
            onChange={(event) => setPhone(event.target.value)}
          />
        </label>
      </div>
      <button type="submit" className="lido-btn lido-bookbar__submit" disabled={!today}>
        Prenota il tavolo
      </button>
      {invalidFields.length > 0 && (
        <p role="alert" className="lido-table-form__error">
          Controlla data, nome e telefono.
        </p>
      )}
      {confirmation && (
        <div role="status" className="lido-table-form__confirmation">
          <strong>Richiesta ricevuta, grazie {confirmation.name}!</strong>
          <span>{confirmation.sentence}</span>
          <span>Demo: nessuna prenotazione reale</span>
        </div>
      )}
    </form>
  )
}
