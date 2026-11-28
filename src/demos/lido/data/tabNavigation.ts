/** Returns the tab index to move to for an arrow, Home or End key, or undefined for any other key. */
export function nextTabIndex(currentIndex: number, tabCount: number, key: string): number | undefined {
  switch (key) {
    case 'ArrowRight':
      return (currentIndex + 1) % tabCount
    case 'ArrowLeft':
      return (currentIndex - 1 + tabCount) % tabCount
    case 'Home':
      return 0
    case 'End':
      return tabCount - 1
    default:
      return undefined
  }
}
