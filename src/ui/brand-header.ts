import logoSvg from '../assets/polarnex-logo-negativ.svg?raw'
import { BRAND_COLORS, PRODUCT_TAGLINE } from '../config/brand'

// Als Data-URI eingebettet: kein zusätzlicher Asset-Pfad in der Even-Hub-WebView.
const LOGO_SRC = `data:image/svg+xml,${encodeURIComponent(logoSvg)}`

/** Kopfzeile der Telefon-Oberfläche: Polarnex-Wortmarke + „Vision“ (kein eigenes Vision-Lockup vorhanden). */
export function brandHeader(opts: { beta?: boolean } = {}): string {
  const beta = opts.beta
    ? `<span style="display:inline-block;margin-top:10px;background:${BRAND_COLORS.brass};color:${BRAND_COLORS.navy};padding:2px 10px;border-radius:12px;font-size:12px;font-weight:600;">Beta</span>`
    : ''
  return `
    <header style="background:${BRAND_COLORS.navy};border-radius:16px;padding:22px 16px 18px;text-align:center;margin-bottom:20px;">
      <h1 style="margin:0;display:inline-flex;align-items:center;gap:10px;font-size:24px;line-height:1;">
        <img src="${LOGO_SRC}" alt="Polarnex" style="height:26px;width:auto;display:block;" />
        <span style="color:${BRAND_COLORS.brass};font-weight:600;letter-spacing:0.02em;">Vision</span>
      </h1>
      <p style="color:#cbd5e1;margin:8px 0 0;font-size:14px;">${PRODUCT_TAGLINE}</p>
      ${beta}
    </header>`
}
