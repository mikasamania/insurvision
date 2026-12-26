import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as brand from '../src/config/brand.ts'

const lies = (pfad: string) => readFileSync(new URL(`../${pfad}`, import.meta.url), 'utf8')
const appJson = JSON.parse(lies('app.json')) as Record<string, unknown>

test('sichtbarer Produktname ist Polarnex Vision', () => {
  assert.equal(brand.PRODUCT_NAME, 'Polarnex Vision')
  assert.equal(brand.HUD_TITLE, 'POLARNEX VISION')
  assert.equal(brand.CRM_NAME, 'Polarnex CRM')
  assert.equal(brand.COMPANY_NAME, 'Polarnex GmbH')
})

test('Manifest-Anzeigename und Seitentitel folgen dem Produktnamen', () => {
  assert.equal(appJson.name, brand.PRODUCT_NAME)
  assert.ok(String(appJson.name).length <= 20, 'evenhub-cli lehnt name > 20 Zeichen ab')
  assert.equal(appJson.author, brand.COMPANY_NAME)
  assert.match(lies('index.html'), new RegExp(`<title>${brand.PRODUCT_NAME}</title>`))
})

test('sichtbare Texte nennen keine alten Insur-Namen mehr', () => {
  for (const datei of ['src/settings.ts', 'src/main.ts', 'src/glass/AppGlasses.ts', 'src/utils/hud-layout.ts', 'index.html']) {
    assert.doesNotMatch(lies(datei), /InsurVision|INSURVISION|INSUR\/\/|Insur360|InsurCRM/, datei)
  }
  for (const perm of appJson.permissions as { desc: string }[]) {
    assert.doesNotMatch(perm.desc, /Insur/i)
  }
})

// Wächter: Diese Werte stecken in installierten Brillen, QR-Codes und der Even-Hub-Registrierung.
// Sie sind vor und nach dem Rebranding gleich; ein Test schlägt nur bei versehentlicher Änderung an.
test('Paket-ID, Paketname und Artefakt bleiben unverändert', () => {
  assert.equal(appJson.package_id, 'de.insur360.insurvision')
  const pkg = JSON.parse(lies('package.json')) as { name: string; scripts: Record<string, string> }
  assert.equal(pkg.name, 'insurvision')
  assert.match(pkg.scripts.build, /-o dist\/insurvision\.ehpk$/)
})

test('Storage-Schlüssel, API-Basis und QR-Felder bleiben unverändert', () => {
  const client = lies('src/api/client.ts')
  assert.match(client, /'https:\/\/thejnigrwckubwdhsbwh\.supabase\.co\/functions\/v1\/insurvision-api'/)
  assert.match(client, /setStorage\('insurvision_api_key', data\.key\)/)
  assert.match(client, /setStorage\('insurvision_api_url', data\.url\)/)
  const settings = lies('src/settings.ts')
  for (const schluessel of ['insurvision_api_key', 'insurvision_api_url', 'insurvision_refresh', 'insurvision_show_commission', 'insurvision_show_reminders']) {
    assert.ok(settings.includes(`'${schluessel}'`), schluessel)
  }
  assert.match(lies('src/main.ts'), /STORAGE_KEY_API = 'insurvision_api_key'/)
  assert.equal(lies('src/glass/AppGlasses.ts').split("info.provider === 'insurcrm'").length - 1, 2)
})
