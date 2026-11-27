/**
 * Waits until the given CSS font shorthands are loaded so canvas text draws
 * with the web fonts instead of a fallback. Never rejects: a font that fails
 * to load is simply drawn with the fallback.
 */
export async function loadCanvasFonts(
  fontSpecs: Array<string>,
  fontSet: Pick<FontFaceSet, 'load'> = document.fonts,
): Promise<void> {
  await Promise.allSettled(fontSpecs.map((spec) => fontSet.load(spec)))
}
