import { visibleAnnouncements } from '../announcement'
import { formatDayMonthIt } from '../dates'
import type { DojoState } from '../useDojoContent'

interface AnnouncementBandProps {
  state: DojoState | undefined
}

/** Notice band above the hero: rendered only after mounting, with every visible announcement stacked, newest first. */
export function AnnouncementBand({ state }: AnnouncementBandProps) {
  if (!state) return null
  const announcements = visibleAnnouncements(state.content.announcements, state.today)
  if (announcements.length === 0) return null

  return (
    <aside className="karate-announcement" aria-label="Avvisi">
      <ul className="karate-announcement__list">
        {announcements.map((announcement) => (
          <li key={announcement.id} className="karate-announcement__row">
            <p className="karate-container karate-announcement__text">
              <time dateTime={announcement.publishedOn} className="karate-announcement__date">
                {formatDayMonthIt(announcement.publishedOn, 'short')}
              </time>
              {' · '}
              {announcement.text}
            </p>
          </li>
        ))}
      </ul>
    </aside>
  )
}
