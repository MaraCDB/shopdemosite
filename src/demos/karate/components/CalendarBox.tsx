import { Link } from '@tanstack/react-router'
import { upcomingEntries } from '../calendar'
import type { DojoState } from '../useDojoContent'
import { CalendarEntryRow } from './CalendarEntryRow'

const VISIBLE_ENTRIES = 6

/** Glass box over the hero photo: title and link are always rendered, the upcoming entries appear after mounting and CSS decides how many show. */
export function CalendarBox({ state }: { state: DojoState | undefined }) {
  const entries = state ? upcomingEntries(state.content.calendar, state.today, VISIBLE_ENTRIES) : []

  return (
    <aside className="karate-cal-box" aria-labelledby="karate-cal-box-title">
      <h2 id="karate-cal-box-title" className="karate-cal-box__title">
        Calendario
      </h2>
      <ul className="karate-cal-box__list" aria-hidden={state ? undefined : true}>
        {state && entries.length === 0 && <li className="karate-cal-box__empty">Nessun evento in programma</li>}
        {entries.map((entry) => (
          <CalendarEntryRow key={entry.id} entry={entry} />
        ))}
      </ul>
      <Link to="/demo/karate/calendario" className="karate-cal-box__link">
        Vedi tutti gli eventi →
      </Link>
    </aside>
  )
}
