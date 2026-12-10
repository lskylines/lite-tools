import QRCode from 'qrcode'

export type QrErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H'

export interface QrCodeOptions {
  text: string
  width: number
  foreground: string
  background: string
  errorCorrectionLevel: QrErrorCorrectionLevel
}

export const DEFAULT_QR_TEXT = 'https://github.com/lskylines/lite-tools'
export const MIN_QR_SIZE = 160
export const MAX_QR_SIZE = 400

export const QR_LEVEL_OPTIONS: Array<{
  value: QrErrorCorrectionLevel
  label: string
  hint: string
}> = [
  { value: 'L', label: 'L（低 · 7%）', hint: '信息密度高，适合干净屏幕' },
  { value: 'M', label: 'M（中 · 15%）', hint: '默认推荐，均衡容错与密度' },
  { value: 'Q', label: 'Q（高 · 25%）', hint: '适合打印或轻微遮挡' },
  { value: 'H', label: 'H（极高 · 30%）', hint: '抗损能力最强' },
]

export async function renderQrToCanvas(
  canvas: HTMLCanvasElement,
  options: QrCodeOptions,
): Promise<void> {
  const safeWidth = Math.min(Math.max(Math.round(options.width), MIN_QR_SIZE), MAX_QR_SIZE)

  await QRCode.toCanvas(canvas, options.text, {
    width: safeWidth,
    margin: 2,
    errorCorrectionLevel: options.errorCorrectionLevel,
    color: {
      dark: options.foreground,
      light: options.background,
    },
  })
}

export function exportCanvasToPngDataUrl(canvas: HTMLCanvasElement): string {
  return canvas.toDataURL('image/png')
}

export function triggerPngDownload(dataUrl: string, filename = 'lite-tools-qrcode.png'): void {
  const link = document.createElement('a')
  link.href = dataUrl
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
