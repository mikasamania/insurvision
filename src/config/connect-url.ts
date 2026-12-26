// Rueckfall = einzige deployte, derzeit Vercel-geschuetzte Connect-Seite (Repo insurvision-connect).
// vision.insur360.de hat kein DNS; vision.polarnex.de wird per VITE_CONNECT_URL eingeschaltet.
export const DEFAULT_CONNECT_URL = 'https://insurvision-connect.vercel.app/connect'

// Die Connect-Seite erzeugt fuer das CRM keinen QR-Code; er entsteht im CRM selbst.
// Bis das CRM mit dem neuen Menuenamen ausgeliefert ist, steht dort noch der alte Name; beide werden genannt.
export const INSURCRM_MENUE_NEU = 'Polarnex Vision (Smart Glasses)'
export const INSURCRM_MENUE_BISHER = 'InsurVision (Smart Glasses)'
export const INSURCRM_QR_PFAD = `Einstellungen → Telefonie, Kalender, Geräte → ${INSURCRM_MENUE_NEU} (bisher „${INSURCRM_MENUE_BISHER}“)`

// Lesbarer Linktext; das Ziel bleibt die URL aus resolveConnectUrl.
export const CONNECT_LINKTEXT = 'Polarnex Vision Connect'

const SICHERE_URL = /^https:\/\/[A-Za-z0-9.-]+(?::\d+)?(?:\/[A-Za-z0-9._~\/-]*)?$/

export function resolveConnectUrl(raw: string | undefined | null): string {
  const wert = (raw ?? '').trim().replace(/\/+$/, '')
  return wert && SICHERE_URL.test(wert) ? wert : DEFAULT_CONNECT_URL
}

export function connectLabel(url: string): string {
  return url.replace(/^https:\/\//, '')
}
