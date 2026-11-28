import { useEffect, useState } from 'react'
import { todayIsoDate } from './booking/season'
import type { IsoDate } from './booking/season'

/** Today's date as AAAA-MM-GG: `undefined` before mounting, so prerendered and hydrated markup match, then `todayIsoDate()`. */
export function useTodayIsoDate(): IsoDate | undefined {
  const [today, setToday] = useState<IsoDate | undefined>(undefined)

  useEffect(() => {
    setToday(todayIsoDate())
  }, [])

  return today
}
