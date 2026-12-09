export interface TokenGeneratorOptions {
  length: number
  withUppercase: boolean
  withLowercase: boolean
  withNumbers: boolean
  withSymbols: boolean
}

export type TokenStrengthLevel = 'empty' | 'weak' | 'medium' | 'strong' | 'very-strong'

export interface TokenStrength {
  level: TokenStrengthLevel
  label: string
}

export const MIN_TOKEN_LENGTH = 4
export const MAX_TOKEN_LENGTH = 128

const CHARSETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{}|;:,.<>?',
} as const

export function buildCharset(options: Omit<TokenGeneratorOptions, 'length'>): string {
  const { withUppercase, withLowercase, withNumbers, withSymbols } = options
  const parts: string[] = []

  if (withUppercase) parts.push(CHARSETS.uppercase)
  if (withLowercase) parts.push(CHARSETS.lowercase)
  if (withNumbers) parts.push(CHARSETS.numbers)
  if (withSymbols) parts.push(CHARSETS.symbols)

  return parts.join('')
}

function getRandomIndices(count: number, max: number): number[] {
  if (typeof globalThis.crypto !== 'undefined' && typeof globalThis.crypto.getRandomValues === 'function') {
    const buffer = new Uint32Array(count)
    globalThis.crypto.getRandomValues(buffer)
    return Array.from(buffer, value => value % max)
  }

  return Array.from({ length: count }, () => Math.floor(Math.random() * max))
}

export function generateToken(options: TokenGeneratorOptions): string {
  const { length, ...charsetOptions } = options
  const charset = buildCharset(charsetOptions)

  if (!charset || length <= 0) {
    return ''
  }

  const safeLength = Math.min(Math.max(Math.floor(length), MIN_TOKEN_LENGTH), MAX_TOKEN_LENGTH)
  const indices = getRandomIndices(safeLength, charset.length)

  return indices.map(index => charset[index]).join('')
}

export function evaluateTokenStrength(length: number, charsetSize: number): TokenStrength {
  if (charsetSize <= 0 || length <= 0) {
    return { level: 'empty', label: '未生成' }
  }

  const entropyBits = length * Math.log2(charsetSize)

  if (entropyBits < 40) return { level: 'weak', label: '较弱' }
  if (entropyBits < 64) return { level: 'medium', label: '中等' }
  if (entropyBits < 100) return { level: 'strong', label: '强' }
  return { level: 'very-strong', label: '极强' }
}
