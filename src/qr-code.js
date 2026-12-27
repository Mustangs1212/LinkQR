import QRCode from 'qrcode'

export const QR_ERROR_CORRECTION_LEVEL = 'H'

const colors = {
  dark: '#172554',
  light: '#ffffff',
}

export function createQrDataUrl(value) {
  return QRCode.toDataURL(value, {
    width: 320,
    margin: 2,
    errorCorrectionLevel: QR_ERROR_CORRECTION_LEVEL,
    color: colors,
  })
}

export function createQrSvg(value) {
  return QRCode.toString(value, {
    type: 'svg',
    width: 1200,
    margin: 4,
    errorCorrectionLevel: QR_ERROR_CORRECTION_LEVEL,
    color: colors,
  })
}
