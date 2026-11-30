export type PhotoName =
  | 'palestra'
  | 'palestra-v'
  | 'bambini-saluto'
  | 'kata-adulto'
  | 'maestro-correzione'
  | 'istruttore'
  | 'istruttore2'
  | 'istruttrice'
  | 'maestri'
  | 'maestri2'
  | 'cinture'

export const KARATE_PHOTOS: Record<PhotoName, { width: number; height: number }> = {
  palestra: { width: 1200, height: 670 },
  'palestra-v': { width: 756, height: 1344 },
  'bambini-saluto': { width: 864, height: 1152 },
  'kata-adulto': { width: 895, height: 1120 },
  'maestro-correzione': { width: 895, height: 1120 },
  istruttore: { width: 895, height: 1120 },
  istruttore2: { width: 895, height: 1120 },
  istruttrice: { width: 895, height: 1120 },
  maestri: { width: 1200, height: 800 },
  maestri2: { width: 1200, height: 800 },
  cinture: { width: 1200, height: 800 },
}
