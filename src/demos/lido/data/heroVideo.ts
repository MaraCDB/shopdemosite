/** Accessible label of the hero video toggle button for the current playback state. */
export function getHeroVideoToggleLabel(isPaused: boolean): string {
  return isPaused ? 'Riproduci il video' : 'Metti in pausa il video'
}
