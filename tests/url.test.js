import assert from 'node:assert/strict'
import test from 'node:test'
import { parseWebUrl, validateWebUrl } from '../src/url.js'

test('accepts absolute HTTP and HTTPS URLs', () => {
  assert.equal(parseWebUrl('https://example.com/path?query=qr').href, 'https://example.com/path?query=qr')
  assert.equal(parseWebUrl('http://localhost:5173/').href, 'http://localhost:5173/')
})

test('rejects empty, relative, and malformed values', () => {
  assert.equal(parseWebUrl(''), null)
  assert.equal(parseWebUrl('   '), null)
  assert.equal(parseWebUrl('/relative/path'), null)
  assert.equal(parseWebUrl('https://'), null)
  assert.equal(parseWebUrl('https:/example.com'), null)
  assert.equal(parseWebUrl('not a url'), null)
})

test('rejects non-web protocols', () => {
  assert.equal(parseWebUrl('mailto:hello@example.com'), null)
  assert.equal(parseWebUrl('javascript:alert(1)'), null)
  assert.equal(parseWebUrl('ftp://example.com/file'), null)
})

test('distinguishes empty, missing-scheme, and invalid web addresses', () => {
  assert.equal(validateWebUrl('   ').error, 'empty')
  assert.equal(validateWebUrl('example.com').error, 'missing-scheme')
  assert.equal(validateWebUrl('example.com:8080/path').error, 'missing-scheme')
  assert.equal(validateWebUrl('https://').error, 'invalid')
  assert.equal(validateWebUrl('ftp://example.com').error, 'invalid')
  assert.equal(validateWebUrl('https://example.com').url.href, 'https://example.com/')
})
