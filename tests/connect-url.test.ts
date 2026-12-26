import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as connectConfig from '../src/config/connect-url.ts'
import { DEFAULT_CONNECT_URL, connectLabel, resolveConnectUrl } from '../src/config/connect-url.ts'

test('ohne Env gilt der Rueckfall auf die heute deployte Connect-Seite', () => {
  assert.equal(DEFAULT_CONNECT_URL, 'https://insurvision-connect.vercel.app/connect')
  assert.equal(resolveConnectUrl(undefined), DEFAULT_CONNECT_URL)
  assert.equal(resolveConnectUrl(''), DEFAULT_CONNECT_URL)
  assert.equal(resolveConnectUrl('   '), DEFAULT_CONNECT_URL)
})

test('VITE_CONNECT_URL schaltet auf die neue Domain um', () => {
  assert.equal(resolveConnectUrl('https://vision.polarnex.de/connect'), 'https://vision.polarnex.de/connect')
  assert.equal(resolveConnectUrl(' https://vision.polarnex.de/connect/ '), 'https://vision.polarnex.de/connect')
})

test('ungueltige oder unverschluesselte Werte fallen auf den Rueckfall zurueck', () => {
  assert.equal(resolveConnectUrl('vision.polarnex.de/connect'), DEFAULT_CONNECT_URL)
  assert.equal(resolveConnectUrl('http://vision.polarnex.de/connect'), DEFAULT_CONNECT_URL)
  assert.equal(resolveConnectUrl('javascript:alert(1)'), DEFAULT_CONNECT_URL)
  assert.equal(resolveConnectUrl('https://vision.polarnex.de/connect"><script>'), DEFAULT_CONNECT_URL)
})

test('Linktext ist Host und Pfad ohne Schema', () => {
  assert.equal(connectLabel('https://vision.polarnex.de/connect'), 'vision.polarnex.de/connect')
  assert.equal(connectLabel(DEFAULT_CONNECT_URL), 'insurvision-connect.vercel.app/connect')
})

test('settings.ts enthaelt keinen festen Connect-Link mehr', () => {
  const quelle = readFileSync(new URL('../src/settings.ts', import.meta.url), 'utf8')
  assert.doesNotMatch(quelle, /vision\.insur360\.de/)
  assert.doesNotMatch(quelle, /https:\/\/[^"'`\s]*\/connect/)
})

test('Hinweis nennt fuer InsurCRM den Weg in InsurCRM und behaelt den Link fuer andere CRMs', () => {
  const pfad = (connectConfig as Record<string, unknown>).INSURCRM_QR_PFAD
  assert.equal(pfad, 'Einstellungen → Telefonie, Kalender, Geräte → Polarnex Vision (Smart Glasses) (bisher „InsurVision (Smart Glasses)“)')
  const quelle = readFileSync(new URL('../src/settings.ts', import.meta.url), 'utf8')
  assert.equal(quelle.split('${INSURCRM_QR_PFAD}').length - 1, 2, 'QR-Hinweis und Setup-Anleitung nennen den InsurCRM-Weg')
  assert.equal(quelle.split('href="${CONNECT_URL}"').length - 1, 3, 'alle drei Connect-Links bleiben')
  assert.doesNotMatch(quelle, /Öffne <a href="\$\{CONNECT_URL\}"[^<]*<\/a> und scanne den QR-Code/)
})

test('Connect-Links zeigen einen lesbaren Namen, Ziel und Adresse bleiben unveraendert', () => {
  assert.equal((connectConfig as Record<string, unknown>).CONNECT_LINKTEXT, 'Polarnex Vision Connect')
  const quelle = readFileSync(new URL('../src/settings.ts', import.meta.url), 'utf8')
  assert.equal(quelle.split('>${CONNECT_LINKTEXT}</a>').length - 1, 2, 'beide Anleitungslinks nennen den Namen')
  assert.equal(quelle.split('title="${CONNECT_LABEL}"').length - 1, 2, 'die Adresse bleibt als Titel lesbar')
  assert.doesNotMatch(quelle, />\$\{CONNECT_LABEL\}<\/a>/)
  assert.equal(DEFAULT_CONNECT_URL, 'https://insurvision-connect.vercel.app/connect')
})
