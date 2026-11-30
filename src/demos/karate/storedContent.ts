import { z } from 'zod'
import { dojoContentSchema } from './content'
import type { DojoContent } from './content'

export const STORAGE_KEY = 'dojo-kizuna-demo'
export const STORAGE_VERSION = 1

const storedContentSchema = z.object({
  version: z.literal(STORAGE_VERSION),
  content: dojoContentSchema,
})

/** Serializes the content with the storage version, ready for localStorage. */
export function serializeContent(content: DojoContent): string {
  return JSON.stringify({ version: STORAGE_VERSION, content })
}

/** Reads stored content, returning null for missing, malformed, outdated or invalid data. */
export function parseStoredContent(raw: string | null): DojoContent | null {
  if (raw === null) return null
  try {
    const result = storedContentSchema.safeParse(JSON.parse(raw))
    return result.success ? result.data.content : null
  } catch {
    return null
  }
}
