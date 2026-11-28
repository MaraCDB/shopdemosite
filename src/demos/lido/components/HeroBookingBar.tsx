import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { ZONES } from '../booking/pricing'
import type { ZoneId } from '../booking/pricing'
import { bookableRange, firstBookableDate } from '../booking/season'
import type { IsoDate } from '../booking/season'
import { useTodayIsoDate } from '../useTodayIsoDate'

/** Hero text and quick booking bar that sends the chosen date and zone to the booking page. */
export function HeroBookingBar() {
  const navigate = useNavigate()
  const today = useTodayIsoDate()
  const [chosenDate, setChosenDate] = useState<IsoDate>()
  const [zone, setZone] = useState<ZoneId>('centrali')

  const range = today ? bookableRange(today) : undefined
  const dateValue = today ? (chosenDate ?? firstBookableDate(today)) : ''

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void navigate({ to: '/demo/lido/prenota', search: { data: dateValue, zona: zone } })
  }

  return (
    <div className="lido-container lido-hero__content">
      <p className="lido-hero__kicker">RELAX · BEACH · FOOD &amp; DRINK</p>
      <h1 className="lido-hero__title">Il tuo posto al mare</h1>
      <form className="lido-bookbar" onSubmit={handleSubmit}>
        <label className="lido-bookbar__field">
          <span>Giorno</span>
          <input
            type="date"
            value={dateValue}
            min={range?.min}
            max={range?.max}
            disabled={!today}
            required
            onChange={(event) => setChosenDate(event.target.value)}
          />
        </label>
        <label className="lido-bookbar__field">
          <span>Zona</span>
          <select value={zone} onChange={(event) => setZone(event.target.value as ZoneId)}>
            {ZONES.map((candidate) => (
              <option key={candidate.id} value={candidate.id}>
                {candidate.label}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className="lido-btn lido-bookbar__submit" disabled={!today}>
          Vedi posti liberi
        </button>
      </form>
    </div>
  )
}
