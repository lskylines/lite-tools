export type JsonFormatMode = 'pretty-2' | 'pretty-4' | 'minify'

export type JsonFormatStatus = 'empty' | 'valid' | 'error'

export interface JsonFormatResult {
  status: JsonFormatStatus
  output: string
  errorMessage: string
  lineCount: number
  charCount: number
}

export const SAMPLE_JSON = `{"name":"LiteTools","version":"1.0.0","features":["Token 生成","JSON 校验","二维码生成"],"meta":{"offline":true,"storage":"localStorage"}}`

function getLineAndColumn(source: string, position: number): { line: number, column: number } {
  const safePos = Math.min(Math.max(position, 0), source.length)
  const prefix = source.slice(0, safePos)
  const lines = prefix.split('\n')
  return {
    line: lines.length,
    column: lines[lines.length - 1].length + 1,
  }
}

function extractReadableError(raw: string, err: unknown): string {
  const message = err instanceof Error ? err.message : 'JSON 语法解析失败'
  const posMatch = message.match(/position\s+(\d+)/i)

  if (posMatch) {
    const position = Number(posMatch[1])
    if (!Number.isNaN(position)) {
      const { line, column } = getLineAndColumn(raw, position)
      return `第 ${line} 行，第 ${column} 列存在语法错误：${message}`
    }
  }

  return `JSON 语法错误：${message}`
}

export function formatJson(raw: string, mode: JsonFormatMode = 'pretty-2'): JsonFormatResult {
  if (!raw.trim()) {
    return {
      status: 'empty',
      output: '',
      errorMessage: '',
      lineCount: 0,
      charCount: 0,
    }
  }

  try {
    const parsed: unknown = JSON.parse(raw)
    const indent = mode === 'pretty-4' ? 4 : mode === 'pretty-2' ? 2 : 0
    const output = JSON.stringify(parsed, null, indent)

    return {
      status: 'valid',
      output,
      errorMessage: '',
      lineCount: output.split('\n').length,
      charCount: output.length,
    }
  }
  catch (err) {
    return {
      status: 'error',
      output: '',
      errorMessage: extractReadableError(raw, err),
      lineCount: 0,
      charCount: 0,
    }
  }
}
