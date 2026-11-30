import { useCallback, useEffect, useState } from 'react'
import { todayIsoDate } from '../lido/booking/season'
import type { IsoDate } from '../lido/booking/season'
import type { DojoContent } from './content'
import { clearStoredContent, getBrowserStorage, loadStoredContent, storeContent } from './contentStore'
import { buildSampleContent } from './sampleContent'

export type DojoState = { today: IsoDate; content: DojoContent }

type UseDojoContentResult = {
  state: DojoState | undefined
  save: (content: DojoContent) => boolean
  reset: () => void
}

/**
 * Today's date and the dojo content (stored in the browser or sample data).
 * `state` is `undefined` before mounting, so prerendered and hydrated markup match.
 * `save` returns whether the content was stored; `reset` removes the stored content and restores the sample data.
 */
export function useDojoContent(): UseDojoContentResult {
  const [state, setState] = useState<DojoState | undefined>(undefined)

  useEffect(() => {
    const today = todayIsoDate()
    setState({ today, content: loadStoredContent(getBrowserStorage()) ?? buildSampleContent(today) })
  }, [])

  const save = useCallback((content: DojoContent): boolean => {
    if (!storeContent(getBrowserStorage(), content)) return false
    setState((current) => current && { ...current, content })
    return true
  }, [])

  const reset = useCallback(() => {
    clearStoredContent(getBrowserStorage())
    setState((current) => current && { ...current, content: buildSampleContent(current.today) })
  }, [])

  return { state, save, reset }
}
