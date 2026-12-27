import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { translations } from '../src/i18n.js'

function shape(value) {
  if (Array.isArray(value)) {
    return value.map(shape)
  }

  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([key, child]) => [key, shape(child)]),
    )
  }

  return typeof value
}

test('all supported languages provide the same UI and legal document structure', () => {
  const [defaultLanguage, ...otherLanguages] = Object.keys(translations)
  const defaultShape = shape(translations[defaultLanguage])

  for (const language of otherLanguages) {
    assert.deepEqual(shape(translations[language]), defaultShape, `Missing translation content in ${language}`)
  }
})

test('privacy, terms, and imprint remain marked as drafts with operator placeholders', () => {
  for (const [language, copy] of Object.entries(translations)) {
    assert.match(copy.legalDraft, /Draft|Entwurf|Taslak|Borrador/i, `Missing draft warning in ${language}`)
    assert.match(copy.imprintDraft, /Draft|Entwurf|Taslak|borrador/i, `Missing imprint draft warning in ${language}`)
    assert.match(JSON.stringify(copy.documents.privacy), /\[\[/, `Missing privacy placeholders in ${language}`)
    assert.match(JSON.stringify(copy.documents.terms), /\[\[/, `Missing terms placeholders in ${language}`)
    assert.match(JSON.stringify(copy.documents.imprint), /\[\[/, `Missing imprint placeholders in ${language}`)
  }
})

test('generator status, reset, export, and safe decoder actions are localized', () => {
  const keys = [
    'missingSchemeStatus',
    'invalidUrlStatus',
    'resetButton',
    'resetLabel',
    'svgDownloadButton',
    'svgDownloadStarted',
    'svgDownloadFailed',
    'copyGeneratedLinkButton',
    'generatedLinkCopied',
    'generatedLinkCopyFailed',
    'qrPrintNote',
    'scannerOpenButton',
    'imprintButton',
  ]

  for (const [language, copy] of Object.entries(translations)) {
    for (const key of keys) {
      assert.ok(copy[key].trim(), `Missing ${key} in ${language}`)
    }
  }
})

test('every language has accessible language controls and browser privacy copy', () => {
  const controlKeys = [
    'languageMenuLabel',
    'languageToggleLabel',
    'languageDe',
    'languageEn',
    'languageTr',
    'languageEs',
    'themeLabel',
    'privacyHeading',
    'privacyShort',
    'shareSuccess',
    'shareCancelled',
    'shareFallbackSuccess',
    'shareCopyFailure',
    'zoomImageButtonLabel',
    'scannerIdle',
    'scannerDropPrompt',
    'scannerPickButton',
    'scannerInputLabel',
    'scannerResultTitle',
    'scannerSuccess',
    'scannerNoQr',
    'scannerInvalidFile',
    'scannerReadError',
    'scannerNotUrl',
    'scannerTooLarge',
    'scannerCopied',
    'scannerCopyFailed',
    'scannerFileName',
  ]

  for (const [language, copy] of Object.entries(translations)) {
    for (const key of controlKeys) {
      assert.ok(copy[key].trim(), `Missing ${key} in ${language}`)
    }
    assert.match(copy.languageToggleLabel, /\{language\}/, `Missing selected language in toggle label for ${language}`)
    assert.ok(!('urlHint' in copy) && !('scannerHelp' in copy), `Duplicate static guidance remains in ${language}`)
  }
})

test('scanner success is announced only once in its live status region', () => {
  const mainSource = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8')
  assert.doesNotMatch(mainSource, /data-i18n="scannerSuccess"/)
  assert.match(mainSource, /id="scan-result-status"[^>]+role="status"/)
})
