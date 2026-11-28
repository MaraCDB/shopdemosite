import { useEffect, useId, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { useNavigate } from '@tanstack/react-router'
import {
  NAME_ERROR,
  PHONE_ERROR,
  SHORTCUT_COUNT,
  buildBookingConfirmation,
  buildStartState,
  changeDate,
  dateError,
  dateInputMax,
  findInvalidBookingFields,
  formatFreeSpots,
  formatPrice,
  fullZoneNotice,
  hasZone,
  spotLabel,
  spotOptions,
  totalPrice,
  zoneLabelWithRows,
  zoneOptions,
} from '../booking/beachBooking'
import type { BeachSelection, BookingConfirmation, BookingField } from '../booking/beachBooking'
import type { SpotType, ZoneId } from '../booking/pricing'
import type { BookingSearch } from '../booking/search'
import { bookableRange, formatDateIt, formatShortDateIt, nextBookableDates } from '../booking/season'
import type { IsoDate } from '../booking/season'
import { lidoContact } from '../contact'
import { useTodayIsoDate } from '../useTodayIsoDate'

const STEP_TITLES = ['1. Giorno', '2. Zona', '3. Postazione', '4. Riepilogo'] as const

type ChoiceCardProps = {
  name: string
  checked: boolean
  disabled?: boolean
  variant: 'chip' | 'card'
  onSelect: () => void
  children: ReactNode
}

function ChoiceCard({ name, checked, disabled, variant, onSelect, children }: ChoiceCardProps) {
  return (
    <label className={`lido-choice lido-choice--${variant}`}>
      <input
        type="radio"
        className="lido-choice__input"
        name={name}
        checked={checked}
        disabled={disabled}
        onChange={onSelect}
      />
      <span className="lido-choice__box">{children}</span>
    </label>
  )
}

function BookingSkeleton() {
  return (
    <div className="lido-booking__skeleton" aria-busy="true">
      {STEP_TITLES.map((title) => (
        <div key={title} className="lido-step">
          <p className="lido-step__title">{title}</p>
          <span className="lido-booking__placeholder" />
        </div>
      ))}
    </div>
  )
}

type BookingFlowProps = {
  today: IsoDate
  initialSearch: BookingSearch
  onRestart: () => void
}

function BookingFlow({ today, initialSearch, onRestart }: BookingFlowProps) {
  const navigate = useNavigate()
  const dateErrorId = useId()
  const nameErrorId = useId()
  const phoneErrorId = useId()
  const [start] = useState(() => buildStartState(initialSearch, today))
  const [selection, setSelection] = useState<BeachSelection>(start.selection)
  const [dateInput, setDateInput] = useState<string>(start.selection.date)
  const [zoneNotice, setZoneNotice] = useState(start.zoneNotice ?? '')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [invalidFields, setInvalidFields] = useState<BookingField[]>([])
  const [confirmation, setConfirmation] = useState<BookingConfirmation>()
  const nameInputRef = useRef<HTMLInputElement>(null)
  const phoneInputRef = useRef<HTMLInputElement>(null)
  const confirmationTitleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (confirmation) confirmationTitleRef.current?.focus()
  }, [confirmation])

  const range = bookableRange(today)
  const shortcuts = nextBookableDates(today, SHORTCUT_COUNT)
  const dateErrorText = dateError(dateInput, today) ?? ''
  const zones = zoneOptions(selection.date)
  const nameInvalid = invalidFields.includes('name')
  const phoneInvalid = invalidFields.includes('phone')

  function syncUrl(next: BeachSelection) {
    void navigate({
      to: '/demo/lido/prenota',
      search: next.zone ? { data: next.date, zona: next.zone } : { data: next.date },
      replace: true,
    })
  }

  function chooseDate(date: IsoDate) {
    setDateInput(date)
    if (date === selection.date) return
    const result = changeDate(selection, date)
    setSelection(result.selection)
    setZoneNotice(result.clearedZone ? fullZoneNotice(result.clearedZone) : '')
    syncUrl(result.selection)
  }

  function handleDateInputChange(value: string) {
    setDateInput(value)
    if (!dateError(value, today)) chooseDate(value)
  }

  function chooseZone(zone: ZoneId) {
    const next = { ...selection, zone }
    setSelection(next)
    setZoneNotice('')
    syncUrl(next)
  }

  function chooseSpot(spot: SpotType) {
    setSelection({ ...selection, spot })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!hasZone(selection)) return
    const invalid = findInvalidBookingFields({ name, phone })
    setInvalidFields(invalid)
    if (invalid.length === 0) {
      setConfirmation(buildBookingConfirmation(selection, name))
      return
    }
    const firstInvalidInput = invalid[0] === 'name' ? nameInputRef.current : phoneInputRef.current
    firstInvalidInput?.focus()
  }

  function handleRestart() {
    void navigate({ to: '/demo/lido/prenota', search: {}, replace: true })
    onRestart()
  }

  if (confirmation) {
    return (
      <div className="lido-booking__confirmation">
        <h2 className="lido-booking__confirmation-title" tabIndex={-1} ref={confirmationTitleRef}>
          Richiesta ricevuta, grazie {confirmation.name}!
        </h2>
        <p className="lido-booking__code">
          Codice prenotazione <strong>{confirmation.code}</strong>
        </p>
        <dl className="lido-booking__summary">
          <div>
            <dt>Giorno</dt>
            <dd>{confirmation.dateLabel}</dd>
          </div>
          <div>
            <dt>Zona</dt>
            <dd>{confirmation.zoneLabel}</dd>
          </div>
          <div>
            <dt>Postazione</dt>
            <dd>{confirmation.spotLabel}</dd>
          </div>
          <div>
            <dt>Totale</dt>
            <dd>{confirmation.totalLabel}</dd>
          </div>
        </dl>
        <p>Il numero dell'ombrellone lo assegna il lido all'arrivo.</p>
        <p className="lido-booking__demo-note">Demo: nessuna prenotazione reale</p>
        <button type="button" className="lido-btn lido-btn--ghost" onClick={handleRestart}>
          Nuova prenotazione
        </button>
      </div>
    )
  }

  return (
    <>
      {start.seasonNotice && <p className="lido-booking__season-notice">{start.seasonNotice}</p>}

      <fieldset className="lido-step">
        <legend className="lido-step__title">{STEP_TITLES[0]}</legend>
        <div className="lido-booking__choices">
          {shortcuts.map((date) => (
            <ChoiceCard
              key={date}
              name="lido-day"
              variant="chip"
              checked={selection.date === date}
              onSelect={() => chooseDate(date)}
            >
              {formatShortDateIt(date)}
            </ChoiceCard>
          ))}
        </div>
        <label className="lido-bookbar__field lido-booking__date">
          <span>Oppure scegli un altro giorno</span>
          <input
            type="date"
            value={dateInput}
            min={range.min}
            max={dateInputMax(selection.date, today)}
            aria-invalid={dateErrorText !== ''}
            aria-describedby={dateErrorText ? dateErrorId : undefined}
            onChange={(event) => handleDateInputChange(event.target.value)}
          />
        </label>
        <p role="alert" id={dateErrorId} className="lido-booking__error">
          {dateErrorText}
        </p>
      </fieldset>

      <fieldset className="lido-step">
        <legend className="lido-step__title">{STEP_TITLES[1]}</legend>
        <div className="lido-booking__choices lido-booking__choices--zones">
          {zones.map((zone) => (
            <ChoiceCard
              key={zone.id}
              name="lido-zone"
              variant="card"
              checked={selection.zone === zone.id}
              disabled={zone.isFull}
              onSelect={() => chooseZone(zone.id)}
            >
              <span className="lido-zone__main">
                <strong className="lido-zone__name">{zone.label}</strong>
                <span className="lido-zone__rows">file {zone.rows}</span>
                <span className={zone.isFull ? 'lido-zone__badge lido-zone__badge--full' : 'lido-zone__badge'}>
                  {formatFreeSpots(zone.freeSpotCount)}
                </span>
              </span>
              <span className="lido-zone__price">
                <strong>{formatPrice(zone.price)}</strong>
                <span>Ombrellone + 2 lettini</span>
              </span>
            </ChoiceCard>
          ))}
        </div>
        <p role="status" className="lido-booking__notice">
          {zoneNotice}
        </p>
      </fieldset>

      {hasZone(selection) ? (
        <fieldset className="lido-step">
          <legend className="lido-step__title">{STEP_TITLES[2]}</legend>
          <div className="lido-booking__choices lido-booking__choices--spots">
            {spotOptions(selection.date, selection.zone).map((spot) => (
              <ChoiceCard
                key={spot.id}
                name="lido-spot"
                variant="card"
                checked={selection.spot === spot.id}
                onSelect={() => chooseSpot(spot.id)}
              >
                <span className="lido-zone__main">
                  <strong className="lido-zone__name">{spot.label}</strong>
                </span>
                <span className="lido-zone__price">
                  <strong>{formatPrice(spot.price)}</strong>
                </span>
              </ChoiceCard>
            ))}
          </div>
        </fieldset>
      ) : (
        <div className="lido-step lido-step--locked">
          <p className="lido-step__title">{STEP_TITLES[2]}</p>
          <p>Scegli prima una zona.</p>
        </div>
      )}

      {hasZone(selection) ? (
        <form className="lido-step" onSubmit={handleSubmit} noValidate>
          <h2 className="lido-step__title">{STEP_TITLES[3]}</h2>
          <dl className="lido-booking__summary">
            <div>
              <dt>Giorno</dt>
              <dd>{formatDateIt(selection.date)}</dd>
            </div>
            <div>
              <dt>Zona</dt>
              <dd>{zoneLabelWithRows(selection.zone)}</dd>
            </div>
            <div>
              <dt>Postazione</dt>
              <dd>{spotLabel(selection.spot)}</dd>
            </div>
            <div>
              <dt>Totale</dt>
              <dd>{formatPrice(totalPrice(selection))}</dd>
            </div>
          </dl>
          <div className="lido-booking__contact">
            <div>
              <label className="lido-bookbar__field">
                <span>Nome</span>
                <input
                  ref={nameInputRef}
                  type="text"
                  value={name}
                  autoComplete="name"
                  aria-invalid={nameInvalid}
                  aria-describedby={nameInvalid ? nameErrorId : undefined}
                  onChange={(event) => setName(event.target.value)}
                />
              </label>
              <p role="alert" id={nameErrorId} className="lido-booking__error">
                {nameInvalid ? NAME_ERROR : ''}
              </p>
            </div>
            <div>
              <label className="lido-bookbar__field">
                <span>Telefono</span>
                <input
                  ref={phoneInputRef}
                  type="tel"
                  value={phone}
                  autoComplete="tel"
                  aria-invalid={phoneInvalid}
                  aria-describedby={phoneInvalid ? phoneErrorId : undefined}
                  onChange={(event) => setPhone(event.target.value)}
                />
              </label>
              <p role="alert" id={phoneErrorId} className="lido-booking__error">
                {phoneInvalid ? PHONE_ERROR : ''}
              </p>
            </div>
          </div>
          <p className="lido-booking__group-hint">
            Siete in tanti?{' '}
            <a href={lidoContact.whatsappUrl} target="_blank" rel="noopener noreferrer">
              Scriveteci su WhatsApp
            </a>
          </p>
          <button type="submit" className="lido-btn">
            Invia richiesta
          </button>
        </form>
      ) : (
        <div className="lido-step lido-step--locked">
          <p className="lido-step__title">{STEP_TITLES[3]}</p>
          <p>Scegli prima una zona.</p>
        </div>
      )}
    </>
  )
}

/** Step-by-step umbrella booking: day, zone, spot type and summary, ending in a fake confirmation without any data sent. */
export function BeachBooking({ search }: { search: BookingSearch }) {
  const today = useTodayIsoDate()
  const [session, setSession] = useState({ id: 0, search })
  const titleRef = useRef<HTMLHeadingElement>(null)

  function restart() {
    setSession((previous) => ({ id: previous.id + 1, search: {} }))
    titleRef.current?.focus()
  }

  return (
    <section className="lido-section lido-booking-section">
      <div className="lido-container">
        <span className="lido-kicker">Spiaggia</span>
        <h1 className="lido-title" tabIndex={-1} ref={titleRef}>
          Prenota
        </h1>
        <p className="lido-lead">Scegli il giorno, la zona e la postazione: ti riserviamo il posto in pochi passi.</p>
        {today ? (
          <BookingFlow key={session.id} today={today} initialSearch={session.search} onRestart={restart} />
        ) : (
          <BookingSkeleton />
        )}
      </div>
    </section>
  )
}
