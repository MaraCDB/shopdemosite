import type { DojoContent } from './content'
import { parseStoredContent, serializeContent, STORAGE_KEY } from './storedContent'

export type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

/** Returns localStorage, or undefined on the server or when the browser denies access. */
export function getBrowserStorage(): StorageLike | undefined {
  try {
    return typeof window === 'undefined' ? undefined : window.localStorage
  } catch {
    return undefined
  }
}

/** Loads the saved content, or null when there is none, it is invalid or storage fails. */
export function loadStoredContent(storage: StorageLike | undefined): DojoContent | null {
  try {
    return storage ? parseStoredContent(storage.getItem(STORAGE_KEY)) : null
  } catch {
    return null
  }
}

/** Saves the content and tells whether the write succeeded. */
export function storeContent(storage: StorageLike | undefined, content: DojoContent): boolean {
  if (!storage) return false
  try {
    storage.setItem(STORAGE_KEY, serializeContent(content))
    return true
  } catch {
    return false
  }
}

/** Removes the saved content, ignoring storage errors. */
export function clearStoredContent(storage: StorageLike | undefined): void {
  try {
    storage?.removeItem(STORAGE_KEY)
  } catch {
    return
  }
}
