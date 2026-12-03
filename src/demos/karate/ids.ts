/** Builds an id with the given prefix that no existing id uses; `now` is a timestamp in milliseconds. */
export function createListItemId(prefix: string, existingIds: string[], now: number = Date.now()): string {
  const base = `${prefix}-${now.toString(36)}-${existingIds.length}`
  const takenIds = new Set(existingIds)
  let id = base
  for (let suffix = 1; takenIds.has(id); suffix += 1) id = `${base}-${suffix}`
  return id
}
