export function parseWebUrl(value) {
  const trimmedValue = value.trim()

  if (!/^https?:\/\//i.test(trimmedValue)) {
    return null
  }

  try {
    const url = new URL(trimmedValue)

    if ((url.protocol !== 'http:' && url.protocol !== 'https:') || !url.hostname) {
      return null
    }

    return url
  } catch {
    return null
  }
}

export function validateWebUrl(value) {
  const trimmedValue = value.trim()

  if (!trimmedValue) {
    return { url: null, error: 'empty' }
  }

  const url = parseWebUrl(trimmedValue)
  if (url) {
    return { url, error: null }
  }

  const hasScheme = /^[a-z][a-z\d+.-]*:/i.test(trimmedValue)
  const looksLikeHostWithPort = /^(?:localhost|(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z\d-]{2,}|(?:\d{1,3}\.){3}\d{1,3})(?::\d+)?(?:[/?#]|$)/i.test(trimmedValue)

  return {
    url: null,
    error: !hasScheme || looksLikeHostWithPort ? 'missing-scheme' : 'invalid',
  }
}
