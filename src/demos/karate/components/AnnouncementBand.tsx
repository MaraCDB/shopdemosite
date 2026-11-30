import { isAnnouncementVisible } from '../announcement'
import { formatDayMonthIt } from '../dates'
import type { DojoState } from '../useDojoContent'

interface AnnouncementBandProps {
  state: DojoState | undefined
}

/** Notice band above the hero: rendered only after mounting, while the announcement is inside its publication window. */
export function AnnouncementBand({ state }: AnnouncementBandProps) {
  const announcement = state?.content.announcement ?? null
  if (!state || !announcement || !isAnnouncementVisible(announcement, state.today)) return null

  return (
    <aside className="karate-announcement" aria-label="Avviso">
      <p className="karate-container karate-announcement__text">
        <time dateTime={announcement.publishedOn} className="karate-announcement__date">
          {formatDayMonthIt(announcement.publishedOn, 'short')}
        </time>
        {' · '}
        {announcement.text}
      </p>
    </aside>
  )
}
