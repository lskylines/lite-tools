import { onBeforeUnmount, ref } from 'vue'

function fallbackCopy(text: string): boolean {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()

  let ok = false
  try {
    ok = document.execCommand('copy')
  }
  catch {
    ok = false
  }
  finally {
    document.body.removeChild(textarea)
  }

  return ok
}

export function useCopy(resetAfterMs = 1500) {
  const copied = ref(false)
  const copyError = ref<string | null>(null)
  let timer: ReturnType<typeof setTimeout> | null = null

  function clearTimer() {
    if (timer !== null) {
      clearTimeout(timer)
      timer = null
    }
  }

  async function copy(text: string): Promise<boolean> {
    if (!text) {
      return false
    }

    copyError.value = null

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      }
      else if (!fallbackCopy(text)) {
        throw new Error('当前环境不支持剪贴板写入')
      }

      copied.value = true
      clearTimer()
      timer = setTimeout(() => {
        copied.value = false
        timer = null
      }, resetAfterMs)
      return true
    }
    catch (err) {
      if (fallbackCopy(text)) {
        copied.value = true
        clearTimer()
        timer = setTimeout(() => {
          copied.value = false
          timer = null
        }, resetAfterMs)
        return true
      }

      copied.value = false
      copyError.value = err instanceof Error ? err.message : '复制失败，请手动复制'
      return false
    }
  }

  onBeforeUnmount(() => {
    clearTimer()
  })

  return {
    copied,
    copyError,
    copy,
  }
}
