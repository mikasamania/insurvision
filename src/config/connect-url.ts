// Rueckfall = die heute deployte Connect-Seite (Repo insurvision-connect).
// vision.insur360.de hat kein DNS; vision.polarnex.de wird per VITE_CONNECT_URL eingeschaltet.
export const DEFAULT_CONNECT_URL = 'https://insurvision-connect.vercel.app/connect'

const SICHERE_URL = /^https:\/\/[A-Za-z0-9.-]+(?::\d+)?(?:\/[A-Za-z0-9._~\/-]*)?$/

export function resolveConnectUrl(raw: string | undefined | null): string {
  const wert = (raw ?? '').trim().replace(/\/+$/, '')
  return wert && SICHERE_URL.test(wert) ? wert : DEFAULT_CONNECT_URL
}

export function connectLabel(url: string): string {
  return url.replace(/^https:\/\//, '')
}
