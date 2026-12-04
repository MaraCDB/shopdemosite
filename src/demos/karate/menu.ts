/** True when a pointer press on `target` lands outside `container`, so an open menu inside it should close. */
export function isOutsidePress(container: Pick<Node, 'contains'> | null, target: EventTarget | null): boolean {
  if (!container) return false
  return !container.contains(target as Node | null)
}
