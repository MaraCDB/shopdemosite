import { totalFreeSpots } from '../booking/availability'
import { isInSeason } from '../booking/season'
import { lidoHours, seasonLabel } from '../hours'
import { useTodayIsoDate } from '../useTodayIsoDate'

const beachHours = lidoHours.find((entry) => entry.label === 'Spiaggia')?.value

/** Sand strip with season, beach hours and a badge with today's free spots, shown after mounting. */
export function SeasonStrip() {
  const today = useTodayIsoDate()

  return (
    <div className="lido-season">
      <div className="lido-container lido-season__inner">
        <p>
          {seasonLabel}
          {beachHours && ` · spiaggia ${beachHours}`}
        </p>
        {today && (
          <span className="lido-season__badge">
            {isInSeason(today) ? `Oggi ${totalFreeSpots(today)} posti liberi` : 'Apriamo il 1° giugno'}
          </span>
        )}
      </div>
    </div>
  )
}
