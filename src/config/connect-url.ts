// Oeffentliche Connect-Seite (Repo insurvision-connect); VITE_CONNECT_URL uebersteuert sie.
export const DEFAULT_CONNECT_URL = 'https://vision-connect.polarnex.de/connect'

// Die Connect-Seite erzeugt fuer InsurCRM keinen QR-Code; er entsteht in InsurCRM selbst.
export const INSURCRM_QR_PFAD = 'Einstellungen → Telefonie, Kalender, Geräte → Polarnex Vision (Smart Glasses)'

const SICHERE_URL = /^https:\/\/[A-Za-z0-9.-]+(?::\d+)?(?:\/[A-Za-z0-9._~\/-]*)?$/

export function resolveConnectUrl(raw: string | undefined | null): string {
  const wert = (raw ?? '').trim().replace(/\/+$/, '')
  return wert && SICHERE_URL.test(wert) ? wert : DEFAULT_CONNECT_URL
}

export function connectLabel(url: string): string {
  return url.replace(/^https:\/\//, '')
}
