import assert from 'node:assert/strict'
import test from 'node:test'
import { createQrDataUrl, createQrSvg, QR_ERROR_CORRECTION_LEVEL } from '../src/qr-code.js'

test('creates a PNG data URL for the existing preview and download path', async () => {
  const dataUrl = await createQrDataUrl('https://example.com/png')

  assert.match(dataUrl, /^data:image\/png;base64,/)
})

test('exports a print-ready SVG with the configured correction level and contrast colors', async () => {
  const svg = await createQrSvg('https://example.com/print')

  assert.equal(QR_ERROR_CORRECTION_LEVEL, 'H')
  assert.match(svg, /^<svg\b/)
  assert.match(svg, /xmlns="http:\/\/www\.w3\.org\/2000\/svg"/)
  assert.match(svg, /viewBox="0 0 \d+ \d+"/)
  assert.match(svg, /width="1200"/)
  assert.match(svg, /fill="#ffffff"/)
  assert.match(svg, /stroke="#172554"/)
  assert.doesNotMatch(svg, /<script\b/i)
})
