/** Builds an id with the given prefix that no existing id uses; `now` is a timestamp in milliseconds. */
export function createListItemId(prefix: string, existingIds: string[], now: number = Date.now()): string {
  const base = `${prefix}-${now.toString(36)}-${existingIds.length}`
  const takenIds = new Set(existingIds)
  let id = base
  for (let suffix = 1; takenIds.has(id); suffix += 1) id = `${base}-${suffix}`
  return id
}

/** Collects the problems of each draft by draft id, leaving out the drafts that have none. */
export function problemsByDraftId<T extends { id: string }>(
  drafts: T[],
  problemsOf: (draft: T) => string[],
): Record<string, string[]> {
  const problems: Record<string, string[]> = {}
  for (const draft of drafts) {
    const draftProblems = problemsOf(draft)
    if (draftProblems.length > 0) problems[draft.id] = draftProblems
  }
  return problems
}
