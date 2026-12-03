import { formatBadgeDate, formatEntryWhen } from '../calendar'
import type { CalendarEntry } from '../content'

/** Calendar row: two-tier badge (kind and start date) with title and period, faded with a "Concluso" label when past. */
export function CalendarEntryRow({ entry, past = false }: { entry: CalendarEntry; past?: boolean }) {
  const isClosure = entry.kind === 'closure'

  return (
    <li className={`karate-cal-row${past ? ' karate-cal-row--past' : ''}`}>
      <span className={`karate-cal-row__badge karate-cal-row__badge--${entry.kind}`}>
        <span className="karate-cal-row__kind">{isClosure ? 'CHIUSO' : 'EVENTO'}</span>
        <span className="karate-cal-row__date">{formatBadgeDate(entry.start)}</span>
      </span>
      <span className="karate-cal-row__body">
        <span className="karate-cal-row__title">{entry.title}</span>
        <span className="karate-cal-row__when">{formatEntryWhen(entry)}</span>
        {past && <span className="karate-cal-row__past">Concluso</span>}
      </span>
    </li>
  )
}
