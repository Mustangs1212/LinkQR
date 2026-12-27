import jsQR from 'jsqr'
import './style.css'
import { createQrDataUrl, createQrSvg, QR_ERROR_CORRECTION_LEVEL } from './qr-code.js'
import { parseWebUrl, validateWebUrl } from './url.js'
import { translations } from './i18n.js'

document.querySelector('#app').innerHTML = `
  <div class="app-shell">
    <header class="site-header">
      <a class="brand" href="/" data-i18n-aria-label="brandLabel">
        <svg class="brand-icon" viewBox="0 0 36 36" aria-hidden="true">
          <rect x="3" y="3" width="12" height="12" rx="2" />
          <rect x="7" y="7" width="4" height="4" rx="1" class="brand-icon-cutout" />
          <rect x="21" y="3" width="12" height="12" rx="2" />
          <rect x="25" y="7" width="4" height="4" rx="1" class="brand-icon-cutout" />
          <rect x="3" y="21" width="12" height="12" rx="2" />
          <rect x="7" y="25" width="4" height="4" rx="1" class="brand-icon-cutout" />
          <rect x="21" y="21" width="5" height="5" rx="1" />
          <rect x="29" y="21" width="4" height="4" rx="1" />
          <rect x="21" y="29" width="4" height="4" rx="1" />
          <rect x="29" y="29" width="4" height="4" rx="1" />
        </svg>
        <span>LinkQR</span>
      </a>
      <div class="header-controls">
        <div id="language-picker" class="language-picker">
          <button id="language-toggle" class="language-button language-toggle" type="button" data-language="de" aria-label="Sprache auswählen. Aktuell: Deutsch" aria-controls="language-menu" aria-expanded="false">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <defs><clipPath id="flag-de-clip"><circle cx="12" cy="12" r="11" /></clipPath></defs>
              <g clip-path="url(#flag-de-clip)">
                <path fill="#000" d="M0 0h24v8H0z" />
                <path fill="#dd0000" d="M0 8h24v8H0z" />
                <path fill="#ffce00" d="M0 16h24v8H0z" />
              </g>
            </svg>
            <span class="language-code" aria-hidden="true">DE</span>
          </button>
          <div id="language-menu" class="language-menu" role="group" aria-label="Weitere Sprachen" data-i18n-aria-label="languageMenuLabel" hidden>
            <button class="language-button language-option" type="button" data-language="en" aria-label="Englisch" data-i18n-aria-label="languageEn">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <defs><clipPath id="flag-en-clip"><circle cx="12" cy="12" r="11" /></clipPath></defs>
                <g clip-path="url(#flag-en-clip)">
                  <path fill="#012169" d="M0 0h24v24H0z" />
                  <path d="M0 0 24 24M24 0 0 24" stroke="#fff" stroke-width="5" />
                  <path d="M0 0 24 24M24 0 0 24" stroke="#c8102e" stroke-width="2" />
                  <path d="M12 0v24M0 12h24" stroke="#fff" stroke-width="8" />
                  <path d="M12 0v24M0 12h24" stroke="#c8102e" stroke-width="4" />
                </g>
              </svg>
              <span class="language-code" aria-hidden="true">EN</span>
            </button>
            <button class="language-button language-option" type="button" data-language="tr" aria-label="Türkisch" data-i18n-aria-label="languageTr">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <defs><clipPath id="flag-tr-clip"><circle cx="12" cy="12" r="11" /></clipPath></defs>
                <g clip-path="url(#flag-tr-clip)">
                  <path fill="#e30a17" d="M0 0h24v24H0z" />
                  <circle cx="9.5" cy="12" r="6" fill="#fff" />
                  <circle cx="11.5" cy="10.5" r="5" fill="#e30a17" />
                  <path fill="#fff" d="m17.2 7.6 1.2 2.4 2.7.4-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.4z" />
                </g>
              </svg>
              <span class="language-code" aria-hidden="true">TR</span>
            </button>
            <button class="language-button language-option" type="button" data-language="es" aria-label="Spanisch" data-i18n-aria-label="languageEs">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <defs><clipPath id="flag-es-clip"><circle cx="12" cy="12" r="11" /></clipPath></defs>
                <g clip-path="url(#flag-es-clip)">
                  <path fill="#aa151b" d="M0 0h24v24H0z" />
                  <path fill="#f1bf00" d="M0 6h24v12H0z" />
                </g>
              </svg>
              <span class="language-code" aria-hidden="true">ES</span>
            </button>
          </div>
        </div>
        <button id="theme-toggle" class="theme-toggle" type="button" aria-label="Dunkelmodus" aria-pressed="true" data-i18n-aria-label="themeLabel">
          <svg id="moon-icon" viewBox="0 0 20 20" aria-hidden="true" hidden>
            <path d="M16.2 12.6A7.1 7.1 0 0 1 7.4 3.8 7.2 7.2 0 1 0 16.2 12.6Z" />
          </svg>
          <svg id="sun-icon" viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="10" cy="10" r="3.3" />
            <path d="M10 1.8v2M10 16.2v2M18.2 10h-2M3.8 10h-2M15.8 4.2l-1.4 1.4M5.6 14.4l-1.4 1.4M15.8 15.8l-1.4-1.4M5.6 5.6 4.2 4.2" />
          </svg>
        </button>
      </div>
    </header>

    <main>
      <section class="intro" aria-labelledby="page-title">
        <p class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span><span data-i18n="pageEyebrow"></span></p>
        <h1 id="page-title"><span data-i18n="headingFirst"></span><br /><span data-i18n="headingSecond"></span></h1>
        <p class="intro-copy" data-i18n="introCopy"></p>
      </section>

      <aside class="privacy-banner" aria-labelledby="privacy-banner-heading">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 8h18M7 6h.01M10 6h.01" />
        </svg>
        <div>
          <h2 id="privacy-banner-heading" data-i18n="privacyHeading"></h2>
          <p data-i18n="privacyShort"></p>
        </div>
      </aside>

      <section class="generator-card" aria-labelledby="generator-title">
        <h2 id="generator-title" class="visually-hidden" data-i18n="generatorTitle"></h2>
        <div class="input-panel">
          <div class="input-heading">
            <div class="section-label"><span>01</span><span data-i18n="linkStep"></span></div>
            <button id="reset-button" class="reset-button" type="button" disabled data-i18n-aria-label="resetLabel">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M16.5 7.5A7 7 0 1 0 17 10M16.5 3.5v4h-4" />
              </svg>
              <span data-i18n="resetButton"></span>
            </button>
          </div>
          <form id="url-form" novalidate>
            <label for="url-input" data-i18n="urlLabel"></label>
            <div class="input-wrap">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M10 13.5a4.5 4.5 0 0 0 6.36 0l3-3A4.5 4.5 0 0 0 13 4.14l-1.72 1.72" />
                <path d="M14 10.5a4.5 4.5 0 0 0-6.36 0l-3 3A4.5 4.5 0 0 0 11 19.86l1.72-1.72" />
              </svg>
              <input
                id="url-input"
                name="url"
                type="url"
                inputmode="url"
                autocomplete="url"
                autocapitalize="off"
                spellcheck="false"
                aria-describedby="status-message"
              />
            </div>
            <p id="status-message" class="status-message" role="status" aria-live="polite" aria-atomic="true"></p>
          </form>

        </div>

        <div class="preview-panel">
          <div class="preview-heading">
            <div class="section-label"><span>02</span><span data-i18n="qrStep"></span></div>
            <span id="preview-state" class="preview-state"></span>
          </div>
          <div class="qr-stage">
            <button id="qr-zoom-trigger" class="qr-zoom-trigger" type="button" hidden disabled data-i18n-aria-label="qrZoomTriggerLabel">
              <img id="qr-image" class="qr-image" alt="" />
            </button>
            <div id="qr-placeholder" class="qr-placeholder" aria-hidden="true">
              <svg viewBox="0 0 104 104">
                <path d="M8 40V15a7 7 0 0 1 7-7h25M64 8h25a7 7 0 0 1 7 7v25M96 64v25a7 7 0 0 1-7 7H64M40 96H15a7 7 0 0 1-7-7V64" />
                <path d="M31 31h12v12H31zM61 31h12v12H61zM31 61h12v12H31zM61 61h5v5h-5zM73 61v5M61 73h5M73 73h5" />
              </svg>
              <p data-i18n="qrPlaceholder"></p>
            </div>
          </div>
          <p id="generated-link" class="generated-link" hidden></p>
          <p id="qr-print-note" class="qr-print-note" data-i18n="qrPrintNote"></p>
          <div class="actions">
            <button id="download-button" class="button button-primary" type="button" disabled>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 2.5v9M6.5 8.5 10 12l3.5-3.5M3.5 13.5v2A1.5 1.5 0 0 0 5 17h10a1.5 1.5 0 0 0 1.5-1.5v-2" />
              </svg>
              <span data-i18n="downloadButton"></span>
            </button>
            <button id="svg-download-button" class="button button-secondary" type="button" disabled>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 2.5v9M6.5 8.5 10 12l3.5-3.5M3.5 13.5v2A1.5 1.5 0 0 0 5 17h10a1.5 1.5 0 0 0 1.5-1.5v-2" />
              </svg>
              <span data-i18n="svgDownloadButton"></span>
            </button>
            <button id="copy-generated-link-button" class="button button-secondary" type="button" disabled>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <rect x="7" y="6" width="9" height="11" rx="1.5" />
                <path d="M13 6V4.5A1.5 1.5 0 0 0 11.5 3h-7A1.5 1.5 0 0 0 3 4.5v9A1.5 1.5 0 0 0 4.5 15H7" />
              </svg>
              <span data-i18n="copyGeneratedLinkButton"></span>
            </button>
            <button id="share-button" class="button button-secondary" type="button" disabled>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 13V3M6.5 6.5 10 3l3.5 3.5M4 10.5v4A2.5 2.5 0 0 0 6.5 17h7a2.5 2.5 0 0 0 2.5-2.5v-4" />
              </svg>
              <span data-i18n="shareButton"></span>
            </button>
          </div>
        </div>
      </section>

      <section id="scanner-card" class="scanner-card" aria-labelledby="scanner-title">
        <div class="scanner-intro">
          <div class="section-label"><span>03</span><span id="scanner-title" data-i18n="scannerTitle"></span></div>
          <p class="scanner-description" data-i18n="scannerDescription"></p>
        </div>
        <div class="scanner-controls">
          <label id="qr-upload-zone" class="upload-dropzone">
            <input
              id="qr-file-input"
              class="file-input"
              type="file"
              accept=".png,.jpg,.jpeg,.webp,.gif,.bmp,image/png,image/jpeg,image/webp,image/gif,image/bmp"
              data-i18n-aria-label="scannerInputLabel"
              aria-describedby="scanner-drop-prompt scan-status"
            />
            <svg class="upload-dropzone-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3.5 3.5h6v6h-6zM14.5 3.5h6v6h-6zM3.5 14.5h6v6h-6z" />
              <path d="M14.5 14.5h2v2h-2zM18.5 14.5v2M14.5 18.5h2M18.5 18.5h2v2h-2z" />
            </svg>
            <span id="scanner-drop-prompt" class="upload-prompt" data-i18n="scannerDropPrompt"></span>
            <span class="button button-secondary upload-button" aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <path d="M10 13V3M6.5 6.5 10 3l3.5 3.5M4 11.5v3A2.5 2.5 0 0 0 6.5 17h7a2.5 2.5 0 0 0 2.5-2.5v-3" />
              </svg>
              <span data-i18n="scannerPickButton"></span>
            </span>
          </label>
          <span id="selected-file" class="selected-file" hidden></span>
          <p id="scan-status" class="status-message scan-status" role="status" aria-live="polite" aria-atomic="true"></p>
        </div>
        <section id="scan-result" class="scan-result" aria-labelledby="scan-result-title" hidden>
          <div class="section-label">
            <span>04</span>
            <h3 id="scan-result-title" data-i18n="scannerResultTitle"></h3>
          </div>
          <div class="scan-result-separator" aria-hidden="true"></div>
          <label class="visually-hidden" for="decoded-link" data-i18n="scannerLinkLabel"></label>
          <div class="result-actions">
            <input id="decoded-link" type="text" readonly />
            <button id="copy-decoded-button" class="button button-secondary" type="button">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <rect x="7" y="6" width="9" height="11" rx="1.5" />
                <path d="M13 6V4.5A1.5 1.5 0 0 0 11.5 3h-7A1.5 1.5 0 0 0 3 4.5v9A1.5 1.5 0 0 0 4.5 15H7" />
              </svg>
              <span data-i18n="scannerCopyButton"></span>
            </button>
            <a id="open-decoded-link" class="button button-primary" href="" target="_blank" rel="noopener noreferrer" hidden>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M11 3h6v6M17 3l-8 8" />
                <path d="M15 11v4.5A1.5 1.5 0 0 1 13.5 17h-8A1.5 1.5 0 0 1 4 15.5v-8A1.5 1.5 0 0 1 5.5 6H10" />
              </svg>
              <span data-i18n="scannerOpenButton"></span>
            </a>
          </div>
          <p id="scan-result-status" class="status-message scan-result-status" role="status" aria-live="polite" aria-atomic="true" hidden></p>
        </section>
      </section>
    </main>

    <footer class="site-footer">
      <span data-i18n="footerTagline"></span>
      <nav class="legal-links" data-i18n-aria-label="legalNavLabel">
        <button type="button" data-legal="privacy" data-i18n="privacyButton"></button>
        <button type="button" data-legal="terms" data-i18n="termsButton"></button>
        <button type="button" data-legal="imprint" data-i18n="imprintButton"></button>
      </nav>
    </footer>
  </div>

  <dialog id="zoom-dialog" class="modal-dialog zoom-dialog" aria-labelledby="zoom-title" aria-describedby="zoom-instruction">
    <div class="dialog-surface">
      <h2 id="zoom-title" class="visually-hidden" data-i18n="zoomTitle"></h2>
      <p id="zoom-instruction" class="visually-hidden" data-i18n="zoomInstruction"></p>
      <button id="zoom-image-button" class="zoom-image-button" type="button" data-i18n-aria-label="zoomImageButtonLabel">
        <img id="zoomed-qr-image" alt="" />
      </button>
    </div>
  </dialog>

  <dialog id="legal-dialog" class="modal-dialog legal-dialog" aria-labelledby="legal-title">
    <div class="dialog-surface">
      <div class="dialog-heading">
        <h2 id="legal-title"></h2>
        <button id="legal-close" class="icon-button" type="button" data-i18n-aria-label="dialogClose">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="m5 5 10 10M15 5 5 15" />
          </svg>
        </button>
      </div>
      <p id="legal-draft" class="legal-draft"></p>
      <div id="legal-content" class="legal-content"></div>
    </div>
  </dialog>
`

const languagePicker = document.querySelector('#language-picker')
const languageToggle = document.querySelector('#language-toggle')
const languageMenu = document.querySelector('#language-menu')
const languageOptions = languageMenu.querySelectorAll('.language-option')
const languageLabelKeys = {
  de: 'languageDe',
  en: 'languageEn',
  tr: 'languageTr',
  es: 'languageEs',
}
const languageOrder = Object.keys(languageLabelKeys)
const themeToggle = document.querySelector('#theme-toggle')
const themeColorMeta = document.querySelector('meta[name="theme-color"]')
const moonIcon = document.querySelector('#moon-icon')
const sunIcon = document.querySelector('#sun-icon')
const form = document.querySelector('#url-form')
const urlInput = document.querySelector('#url-input')
const inputWrap = document.querySelector('.input-wrap')
const statusMessage = document.querySelector('#status-message')
const previewState = document.querySelector('#preview-state')
const qrImage = document.querySelector('#qr-image')
const qrPlaceholder = document.querySelector('#qr-placeholder')
const qrZoomTrigger = document.querySelector('#qr-zoom-trigger')
const downloadButton = document.querySelector('#download-button')
const svgDownloadButton = document.querySelector('#svg-download-button')
const copyGeneratedLinkButton = document.querySelector('#copy-generated-link-button')
const resetButton = document.querySelector('#reset-button')
const shareButton = document.querySelector('#share-button')
const qrPrintNote = document.querySelector('#qr-print-note')
const zoomDialog = document.querySelector('#zoom-dialog')
const zoomImageButton = document.querySelector('#zoom-image-button')
const zoomedQrImage = document.querySelector('#zoomed-qr-image')
const qrFileInput = document.querySelector('#qr-file-input')
const uploadDropzone = document.querySelector('#qr-upload-zone')
const scannerCard = document.querySelector('#scanner-card')
const selectedFile = document.querySelector('#selected-file')
const scanStatus = document.querySelector('#scan-status')
const scanResult = document.querySelector('#scan-result')
const scanResultStatus = document.querySelector('#scan-result-status')
const decodedLinkInput = document.querySelector('#decoded-link')
const copyDecodedButton = document.querySelector('#copy-decoded-button')
const openDecodedLink = document.querySelector('#open-decoded-link')
const legalDialog = document.querySelector('#legal-dialog')
const legalTitle = document.querySelector('#legal-title')
const legalDraft = document.querySelector('#legal-draft')
const legalContent = document.querySelector('#legal-content')
const legalCloseButton = document.querySelector('#legal-close')

let currentLanguage = 'de'
let currentTheme = 'dark'
let currentUrl = ''
let currentDataUrl = ''
let decodedUrl = ''
let renderVersion = 0
let scanVersion = 0
let statusKey = 'emptyStatus'
let statusKind = 'info'
let scanStatusKey = 'scannerIdle'
let scanStatusKind = 'info'
let selectedFileName = ''
let lastLegalTrigger = null

const allowedImageTypes = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/bmp'])
const allowedImageExtensions = new Set(['png', 'jpg', 'jpeg', 'webp', 'gif', 'bmp'])
const resultStatusKeys = new Set(['scannerSuccess', 'scannerCopied', 'scannerCopyFailed'])
const maxImagePixels = 30_000_000

function text() {
  return translations[currentLanguage]
}

function setStatus(key, kind = 'info') {
  statusKey = key
  statusKind = kind
  statusMessage.textContent = text()[key]
  statusMessage.dataset.kind = kind
}

function setScanStatus(key, kind = 'info') {
  scanStatusKey = key
  scanStatusKind = kind
  const copy = text()
  const showInResult = resultStatusKeys.has(key)

  scanStatus.hidden = showInResult
  scanStatus.textContent = showInResult ? '' : copy[key]
  scanStatus.dataset.kind = showInResult ? 'info' : kind
  scanResultStatus.hidden = !showInResult
  scanResultStatus.textContent = showInResult ? copy[key] : ''
  scanResultStatus.dataset.kind = showInResult ? kind : 'info'
}

function setPreviewState(key) {
  previewState.textContent = text().previewStates[key]
}

function setInputInvalid(isInvalid) {
  if (isInvalid) {
    urlInput.setAttribute('aria-invalid', 'true')
    inputWrap.dataset.invalid = 'true'
    return
  }

  urlInput.removeAttribute('aria-invalid')
  delete inputWrap.dataset.invalid
}

function applyLanguage(language) {
  if (!Object.hasOwn(translations, language)) {
    return
  }

  currentLanguage = language
  const copy = text()
  document.documentElement.lang = currentLanguage
  document.title = copy.documentTitle

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = copy[element.dataset.i18n]
  })

  document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
    element.setAttribute('aria-label', copy[element.dataset.i18nAriaLabel])
  })

  languageToggle.setAttribute(
    'aria-label',
    copy.languageToggleLabel.replace('{language}', copy[languageLabelKeys[currentLanguage]]),
  )

  urlInput.placeholder = copy.urlPlaceholder
  statusMessage.textContent = copy[statusKey]
  const showInResult = resultStatusKeys.has(scanStatusKey)
  scanStatus.textContent = showInResult ? '' : copy[scanStatusKey]
  scanResultStatus.textContent = showInResult ? copy[scanStatusKey] : ''
  previewState.textContent = copy.previewStates[previewState.dataset.state || 'ready']
  qrPrintNote.textContent = copy.qrPrintNote.replace('H', QR_ERROR_CORRECTION_LEVEL)
  selectedFile.hidden = !selectedFileName
  selectedFile.textContent = selectedFileName
    ? copy.scannerFileName.replace('{name}', selectedFileName)
    : ''

  if (currentUrl) {
    qrImage.alt = `${copy.qrAlt} ${currentUrl}`
    zoomedQrImage.alt = qrImage.alt
  }

  if (zoomDialog.open) {
    document.querySelector('#zoom-title').textContent = copy.zoomTitle
  }
}

function setLanguageMenuOpen(isOpen, returnFocus = false) {
  languageMenu.hidden = !isOpen
  languageToggle.setAttribute('aria-expanded', String(isOpen))

  if (isOpen) {
    languageMenu.querySelector('.language-option').focus()
  } else if (returnFocus) {
    languageToggle.focus()
  }
}

function chooseLanguage(option) {
  const nextLanguage = option.dataset.language

  if (!Object.hasOwn(translations, nextLanguage) || nextLanguage === currentLanguage) {
    setLanguageMenuOpen(false, true)
    return
  }

  const previousLanguage = currentLanguage
  const currentFlag = languageToggle.querySelector('svg')
  const nextFlag = option.querySelector('svg')
  const currentLanguageCode = languageToggle.querySelector('.language-code')
  const nextLanguageCode = option.querySelector('.language-code')
  const currentFlagClone = currentFlag.cloneNode(true)
  const nextFlagClone = nextFlag.cloneNode(true)

  currentFlag.replaceWith(nextFlagClone)
  nextFlag.replaceWith(currentFlagClone)
  currentLanguageCode.textContent = nextLanguage.toUpperCase()
  nextLanguageCode.textContent = previousLanguage.toUpperCase()
  languageToggle.dataset.language = nextLanguage
  option.dataset.language = previousLanguage
  option.dataset.i18nAriaLabel = languageLabelKeys[previousLanguage]

  Array.from(languageOptions)
    .sort((left, right) => languageOrder.indexOf(left.dataset.language) - languageOrder.indexOf(right.dataset.language))
    .forEach((button) => languageMenu.append(button))

  applyLanguage(nextLanguage)
  setLanguageMenuOpen(false, true)
}

function applyTheme() {
  document.documentElement.dataset.theme = currentTheme
  themeToggle.setAttribute('aria-pressed', String(currentTheme === 'dark'))
  moonIcon.hidden = currentTheme === 'dark'
  sunIcon.hidden = currentTheme !== 'dark'
  themeColorMeta.setAttribute('content', currentTheme === 'dark' ? '#111522' : '#f5f6fa')
}

function clearPreview(state = 'ready') {
  currentUrl = ''
  currentDataUrl = ''
  qrImage.removeAttribute('src')
  qrImage.alt = ''
  zoomedQrImage.removeAttribute('src')
  qrZoomTrigger.hidden = true
  qrZoomTrigger.disabled = true
  qrPlaceholder.hidden = false
  document.querySelector('#generated-link').hidden = true
  document.querySelector('#generated-link').textContent = ''
  previewState.dataset.state = state
  setPreviewState(state)
  downloadButton.disabled = true
  svgDownloadButton.disabled = true
  copyGeneratedLinkButton.disabled = true
  resetButton.disabled = !urlInput.value.trim()
  shareButton.disabled = true

  if (zoomDialog.open) {
    zoomDialog.close()
  }
}

async function updatePreview() {
  const requestVersion = ++renderVersion
  const value = urlInput.value

  if (!value.trim()) {
    setInputInvalid(false)
    clearPreview()
    setStatus('emptyStatus')
    return
  }

  const validation = validateWebUrl(value)
  const url = validation.url

  if (!url) {
    setInputInvalid(true)
    clearPreview('check')
    setStatus(validation.error === 'missing-scheme' ? 'missingSchemeStatus' : 'invalidUrlStatus', 'error')
    return
  }

  setInputInvalid(false)
  clearPreview('generating')
  setStatus('generatingStatus')

  try {
    const dataUrl = await createQrDataUrl(url.href)

    if (requestVersion !== renderVersion) {
      return
    }

    currentUrl = url.href
    currentDataUrl = dataUrl
    qrImage.src = dataUrl
    qrImage.alt = `${text().qrAlt} ${url.href}`
    zoomedQrImage.src = dataUrl
    zoomedQrImage.alt = qrImage.alt
    qrZoomTrigger.hidden = false
    qrZoomTrigger.disabled = false
    qrPlaceholder.hidden = true
    const generatedLink = document.querySelector('#generated-link')
    generatedLink.textContent = url.href
    generatedLink.hidden = false
    previewState.dataset.state = 'finished'
    setPreviewState('finished')
    downloadButton.disabled = false
    svgDownloadButton.disabled = false
    copyGeneratedLinkButton.disabled = false
    resetButton.disabled = false
    shareButton.disabled = false
    setStatus('readyStatus', 'success')
  } catch (error) {
    if (requestVersion !== renderVersion) {
      return
    }

    console.error('QR-Code konnte nicht erstellt werden.', error)
    clearPreview('error')
    setStatus('generateError', 'error')
  }
}

function openLegalDocument(documentKey, trigger) {
  const documentCopy = text().documents[documentKey]
  lastLegalTrigger = trigger
  legalTitle.textContent = documentCopy.title
  legalDraft.textContent = documentKey === 'imprint' ? text().imprintDraft : text().legalDraft
  legalContent.replaceChildren()

  documentCopy.sections.forEach((section) => {
    const sectionElement = document.createElement('section')
    const heading = document.createElement('h3')
    heading.textContent = section.heading
    sectionElement.append(heading)

    section.paragraphs.forEach((paragraph) => {
      const paragraphElement = document.createElement('p')
      paragraphElement.textContent = paragraph.replace(/<br\s*\/?>/gi, '\n')
      sectionElement.append(paragraphElement)
    })

    legalContent.append(sectionElement)
  })

  legalDialog.showModal()
  legalCloseButton.focus()
}

function isSupportedImage(file) {
  const extension = file.name.split('.').pop()?.toLowerCase()
  return allowedImageTypes.has(file.type) || allowedImageExtensions.has(extension)
}

async function decodeQrImage(file) {
  const objectUrl = URL.createObjectURL(file)

  try {
    const image = new Image()
    await new Promise((resolve, reject) => {
      image.onload = resolve
      image.onerror = () => reject(new Error('Image file could not be decoded.'))
      image.src = objectUrl
    })

    if (image.naturalWidth * image.naturalHeight > maxImagePixels) {
      const error = new Error('Image exceeds the local decoding pixel limit.')
      error.name = 'ImageTooLargeError'
      throw error
    }

    const canvas = document.createElement('canvas')
    canvas.width = image.naturalWidth
    canvas.height = image.naturalHeight
    const context = canvas.getContext('2d', { willReadFrequently: true })

    if (!context) {
      throw new Error('Canvas is not available.')
    }

    context.drawImage(image, 0, 0)
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height)
    return jsQR(pixels.data, pixels.width, pixels.height, { inversionAttempts: 'attemptBoth' })
  } finally {
    URL.revokeObjectURL(objectUrl)
  }
}

function clearScanResult() {
  decodedUrl = ''
  decodedLinkInput.value = ''
  scanResult.hidden = true
  copyDecodedButton.disabled = true
  openDecodedLink.hidden = true
  openDecodedLink.removeAttribute('href')
  scanResultStatus.hidden = true
  scanResultStatus.textContent = ''
  qrFileInput.removeAttribute('aria-invalid')
  delete uploadDropzone.dataset.invalid
}

async function processQrImageFile(file) {
  if (!file) {
    return
  }

  const requestVersion = ++scanVersion
  selectedFileName = file.name
  selectedFile.hidden = false
  selectedFile.textContent = text().scannerFileName.replace('{name}', file.name)
  scannerCard.removeAttribute('aria-busy')
  clearScanResult()

  if (!isSupportedImage(file)) {
    qrFileInput.setAttribute('aria-invalid', 'true')
    uploadDropzone.dataset.invalid = 'true'
    setScanStatus('scannerInvalidFile', 'error')
    return
  }

  scannerCard.setAttribute('aria-busy', 'true')
  setScanStatus('scannerScanning')

  try {
    const decoded = await decodeQrImage(file)

    if (requestVersion !== scanVersion) {
      return
    }

    if (!decoded) {
      qrFileInput.setAttribute('aria-invalid', 'true')
      uploadDropzone.dataset.invalid = 'true'
      setScanStatus('scannerNoQr', 'error')
      return
    }

    const url = parseWebUrl(decoded.data)

    if (!url) {
      qrFileInput.setAttribute('aria-invalid', 'true')
      uploadDropzone.dataset.invalid = 'true'
      setScanStatus('scannerNotUrl', 'error')
      return
    }

    qrFileInput.removeAttribute('aria-invalid')
    delete uploadDropzone.dataset.invalid
    decodedUrl = url.href
    decodedLinkInput.value = decodedUrl
    openDecodedLink.href = url.href
    openDecodedLink.hidden = false
    scanResult.hidden = false
    copyDecodedButton.disabled = false
    setScanStatus('scannerSuccess', 'success')
  } catch (error) {
    if (requestVersion !== scanVersion) {
      return
    }

    if (error.name === 'ImageTooLargeError') {
      setScanStatus('scannerTooLarge', 'error')
    } else {
      console.error('QR-Bild konnte nicht gelesen werden.', error)
      setScanStatus('scannerReadError', 'error')
    }

    qrFileInput.setAttribute('aria-invalid', 'true')
    uploadDropzone.dataset.invalid = 'true'
  } finally {
    if (requestVersion === scanVersion) {
      scannerCard.removeAttribute('aria-busy')
    }
  }
}

languageToggle.addEventListener('click', () => {
  setLanguageMenuOpen(languageMenu.hidden)
})

languageOptions.forEach((button) => {
  button.addEventListener('click', () => chooseLanguage(button))
})

languagePicker.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !languageMenu.hidden) {
    event.preventDefault()
    setLanguageMenuOpen(false, true)
    return
  }

  if (event.key === 'Tab' && !languageMenu.hidden) {
    if (event.shiftKey && event.target === languageMenu.firstElementChild) {
      event.preventDefault()
      setLanguageMenuOpen(false, true)
    } else if (!event.shiftKey && event.target === languageMenu.lastElementChild) {
      event.preventDefault()
      setLanguageMenuOpen(false)
      themeToggle.focus()
    }
  }
})

document.addEventListener('pointerdown', (event) => {
  if (!languageMenu.hidden && !languagePicker.contains(event.target)) {
    setLanguageMenuOpen(false)
  }
})

themeToggle.addEventListener('click', () => {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light'
  applyTheme()
})

form.addEventListener('submit', (event) => {
  event.preventDefault()
  updatePreview()
})

urlInput.addEventListener('input', updatePreview)
resetButton.addEventListener('click', () => {
  urlInput.value = ''
  updatePreview()
  urlInput.focus()
})

qrZoomTrigger.addEventListener('click', () => {
  if (!currentDataUrl || zoomDialog.open) {
    return
  }

  zoomedQrImage.src = currentDataUrl
  zoomDialog.showModal()
  zoomImageButton.focus()
})

zoomImageButton.addEventListener('click', () => zoomDialog.close())
zoomDialog.addEventListener('click', (event) => {
  if (event.target === zoomDialog) {
    zoomDialog.close()
  }
})
zoomDialog.addEventListener('close', () => {
  if (!qrZoomTrigger.hidden && !qrZoomTrigger.disabled) {
    qrZoomTrigger.focus()
  }
})

downloadButton.addEventListener('click', () => {
  if (!currentDataUrl) {
    return
  }

  const downloadLink = document.createElement('a')
  downloadLink.href = currentDataUrl
  downloadLink.download = 'qr-code.png'
  downloadLink.click()
})

svgDownloadButton.addEventListener('click', async () => {
  if (!currentUrl) {
    return
  }

  try {
    const svg = await createQrSvg(currentUrl)
    const blobUrl = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }))
    const downloadLink = document.createElement('a')
    downloadLink.href = blobUrl
    downloadLink.download = 'qr-code.svg'
    downloadLink.click()
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000)
    setStatus('svgDownloadStarted', 'success')
  } catch (error) {
    console.error('SVG QR-Code konnte nicht erstellt werden.', error)
    setStatus('svgDownloadFailed', 'error')
  }
})

copyGeneratedLinkButton.addEventListener('click', async () => {
  if (!currentUrl) {
    return
  }

  try {
    const copied = await copyTextToClipboard(currentUrl, urlInput)

    if (!copied) {
      throw new Error('The clipboard fallback did not confirm a copy.')
    }

    setStatus('generatedLinkCopied', 'success')
  } catch (error) {
    console.error('Generierter Link konnte nicht in die Zwischenablage kopiert werden.', error)
    urlInput.focus()
    urlInput.select()
    setStatus('generatedLinkCopyFailed', 'error')
  }
})

function createQrShareFile() {
  const prefix = 'data:image/png;base64,'

  if (!currentDataUrl.startsWith(prefix)) {
    throw new Error('The generated QR code is not a PNG data URL.')
  }

  const bytes = Uint8Array.from(atob(currentDataUrl.slice(prefix.length)), (character) => character.charCodeAt(0))
  return new File([bytes], 'qr-code.png', { type: 'image/png' })
}

async function copyTextToClipboard(value, fallbackInput) {
  let clipboardError

  try {
    if (typeof navigator.clipboard?.writeText === 'function') {
      await navigator.clipboard.writeText(value)
      return true
    }
  } catch (error) {
    clipboardError = error
  }

  fallbackInput.focus()
  fallbackInput.select()

  try {
    if (typeof document.execCommand === 'function' && document.execCommand('copy')) {
      return true
    }
  } catch (error) {
    console.error('The legacy clipboard fallback failed.', error)
  }

  if (clipboardError) {
    console.error('The Clipboard API failed.', clipboardError)
  }

  return false
}

shareButton.addEventListener('click', async () => {
  if (!currentUrl || !currentDataUrl) {
    return
  }

  if (typeof navigator.share === 'function') {
    try {
      let shareData = { title: 'LinkQR', text: currentUrl, url: currentUrl }

      if (typeof navigator.canShare === 'function') {
        try {
          const imageFile = createQrShareFile()
          const imageShareData = { files: [imageFile], title: 'LinkQR', text: currentUrl }

          if (navigator.canShare(imageShareData)) {
            shareData = imageShareData
          }
        } catch (error) {
          console.error('The QR image could not be prepared for native sharing.', error)
        }
      }

      await navigator.share(shareData)
      setStatus('shareSuccess', 'success')
      return
    } catch (error) {
      if (error.name === 'AbortError') {
        setStatus('shareCancelled')
        return
      }

      console.error('Native sharing failed; trying the clipboard fallback.', error)
    }
  }

  try {
    const copied = await copyTextToClipboard(currentUrl, urlInput)

    if (!copied) {
      throw new Error('The clipboard fallback did not confirm a copy.')
    }

    setStatus('shareFallbackSuccess', 'success')
  } catch (error) {
    console.error('The share and clipboard fallbacks failed.', error)
    urlInput.focus()
    urlInput.select()
    setStatus('shareCopyFailure', 'error')
  }
})

qrFileInput.addEventListener('change', (event) => {
  const input = event.currentTarget
  const file = input.files?.[0]
  input.value = ''
  processQrImageFile(file)
})

uploadDropzone.addEventListener('dragenter', (event) => {
  event.preventDefault()
  uploadDropzone.dataset.dragOver = 'true'
})

uploadDropzone.addEventListener('dragover', (event) => {
  event.preventDefault()
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = 'copy'
  }
  uploadDropzone.dataset.dragOver = 'true'
})

uploadDropzone.addEventListener('dragleave', (event) => {
  event.preventDefault()
  if (!uploadDropzone.contains(event.relatedTarget)) {
    delete uploadDropzone.dataset.dragOver
  }
})

uploadDropzone.addEventListener('drop', (event) => {
  event.preventDefault()
  delete uploadDropzone.dataset.dragOver

  const file = event.dataTransfer?.files?.[0]
  if (!file) {
    setScanStatus('scannerInvalidFile', 'error')
    return
  }

  processQrImageFile(file)
})

copyDecodedButton.addEventListener('click', async () => {
  if (!decodedUrl) {
    return
  }

  try {
    const copied = await copyTextToClipboard(decodedUrl, decodedLinkInput)

    if (!copied) {
      throw new Error('The clipboard fallback did not confirm a copy.')
    }

    setScanStatus('scannerCopied', 'success')
  } catch (error) {
    console.error('Erkannter Link konnte nicht in die Zwischenablage kopiert werden.', error)
    decodedLinkInput.focus()
    decodedLinkInput.select()
    setScanStatus('scannerCopyFailed', 'error')
  }
})

document.querySelectorAll('[data-legal]').forEach((button) => {
  button.addEventListener('click', () => openLegalDocument(button.dataset.legal, button))
})

legalCloseButton.addEventListener('click', () => legalDialog.close())
legalDialog.addEventListener('click', (event) => {
  if (event.target === legalDialog) {
    legalDialog.close()
  }
})
legalDialog.addEventListener('close', () => lastLegalTrigger?.focus())

applyLanguage(currentLanguage)
applyTheme()
setPreviewState('ready')
setStatus('emptyStatus')
setScanStatus('scannerIdle')
