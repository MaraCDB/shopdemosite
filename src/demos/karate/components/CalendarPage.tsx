import { Link } from '@tanstack/react-router'
import { groupEntriesByMonth, isEntryPast } from '../calendar'
import { useDojoContent } from '../useDojoContent'
import { CalendarEntryRow } from './CalendarEntryRow'

/** Full calendar page: every saved entry grouped by month, past ones faded. */
export function CalendarPage() {
  const { state } = useDojoContent()
  const months = state ? groupEntriesByMonth(state.content.calendar) : []

  return (
    <div className="karate-container karate-calendar-page">
      <h1 className="karate-calendar-page__title">Calendario</h1>
      <p className="karate-calendar-page__subtitle">Eventi e chiusure dell&apos;associazione</p>
      {!state ? (
        <div className="karate-calendar-page__placeholder" aria-hidden="true" />
      ) : months.length === 0 ? (
        <p>Il calendario è vuoto.</p>
      ) : (
        months.map((month) => (
          <section key={month.key} className="karate-calendar-page__month">
            <h2 className="karate-calendar-page__month-title">{month.label}</h2>
            <ul className="karate-calendar-page__list">
              {month.entries.map((entry) => (
                <CalendarEntryRow key={entry.id} entry={entry} past={isEntryPast(entry, state.today)} />
              ))}
            </ul>
          </section>
        ))
      )}
      <Link to="/demo/karate" className="karate-area-link">
        Torna alla home
      </Link>
    </div>
  )
}
