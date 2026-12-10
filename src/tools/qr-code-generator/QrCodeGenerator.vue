<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import {
  DEFAULT_QR_TEXT,
  exportCanvasToPngDataUrl,
  MAX_QR_SIZE,
  MIN_QR_SIZE,
  QR_LEVEL_OPTIONS,
  renderQrToCanvas,
  triggerPngDownload,
} from './qrCode.service'
import type { QrErrorCorrectionLevel } from './qrCode.service'

const text = ref(DEFAULT_QR_TEXT)
const foreground = ref('#111827')
const background = ref('#ffffff')
const errorCorrectionLevel = ref<QrErrorCorrectionLevel>('M')
const size = ref(240)

const canvasRef = ref<HTMLCanvasElement | null>(null)
const errorMessage = ref('')
const isRendered = ref(false)
const downloaded = ref(false)

let renderVersion = 0
let downloadTimer: ReturnType<typeof setTimeout> | null = null

const isEmpty = computed(() => text.value.trim().length === 0)
const canDownload = computed(() => !isEmpty.value && !errorMessage.value && isRendered.value)

async function drawQrCode() {
  const currentVersion = ++renderVersion
  errorMessage.value = ''

  if (isEmpty.value) {
    isRendered.value = false
    return
  }

  await nextTick()
  const canvas = canvasRef.value
  if (!canvas || currentVersion !== renderVersion) {
    return
  }

  try {
    await renderQrToCanvas(canvas, {
      text: text.value,
      width: size.value,
      foreground: foreground.value,
      background: background.value,
      errorCorrectionLevel: errorCorrectionLevel.value,
    })

    if (currentVersion === renderVersion) {
      isRendered.value = true
    }
  }
  catch (err) {
    if (currentVersion === renderVersion) {
      isRendered.value = false
      errorMessage.value = err instanceof Error
        ? `二维码生成失败：${err.message}`
        : '二维码生成失败，请检查输入内容长度'
    }
  }
}

watch(
  [text, foreground, background, errorCorrectionLevel, size],
  () => {
    void drawQrCode()
  },
  { immediate: true },
)

function handleDownload() {
  const canvas = canvasRef.value
  if (!canvas || !canDownload.value) {
    return
  }

  const dataUrl = exportCanvasToPngDataUrl(canvas)
  triggerPngDownload(dataUrl, 'lite-tools-qrcode.png')

  downloaded.value = true
  if (downloadTimer !== null) {
    clearTimeout(downloadTimer)
  }
  downloadTimer = setTimeout(() => {
    downloaded.value = false
    downloadTimer = null
  }, 1500)
}

function resetColors() {
  foreground.value = '#111827'
  background.value = '#ffffff'
}

function fillSample() {
  text.value = DEFAULT_QR_TEXT
}

function clearInput() {
  text.value = ''
}

onBeforeUnmount(() => {
  if (downloadTimer !== null) {
    clearTimeout(downloadTimer)
    downloadTimer = null
  }
})
</script>

<template>
  <div class="qr-tool">
    <div class="qr-grid">
      <section class="panel" aria-label="二维码内容与样式配置">
        <div class="panel-header">
          <label for="qr-input" class="panel-label">文本或链接</label>
          <div class="header-actions">
            <button
              type="button"
              class="ghost-btn"
              data-testid="qr-sample-btn"
              @click="fillSample"
            >
              填入示例
            </button>
            <button
              type="button"
              class="ghost-btn"
              :disabled="!text"
              data-testid="qr-clear-btn"
              @click="clearInput"
            >
              清空
            </button>
          </div>
        </div>

        <textarea
          id="qr-input"
          v-model="text"
          class="text-input"
          :class="{ 'is-error': Boolean(errorMessage) }"
          placeholder="输入网址、微信号或任意文本..."
          data-testid="qr-input"
        />

        <div
          v-if="errorMessage"
          class="error-banner"
          role="alert"
          data-testid="qr-error"
        >
          {{ errorMessage }}
        </div>

        <div class="config-block">
          <div class="config-row">
            <label for="qr-size" class="config-label">尺寸</label>
            <span class="mono-value" data-testid="qr-size-value">{{ size }} px</span>
          </div>
          <input
            id="qr-size"
            v-model.number="size"
            type="range"
            class="range-slider"
            :min="MIN_QR_SIZE"
            :max="MAX_QR_SIZE"
            step="10"
            data-testid="qr-size-slider"
          >
        </div>

        <div class="color-grid">
          <label class="color-field">
            <span class="config-label">前景色</span>
            <div class="color-control">
              <input
                v-model="foreground"
                type="color"
                class="color-picker"
                data-testid="qr-fg-input"
              >
              <span class="mono-value">{{ foreground }}</span>
            </div>
          </label>

          <label class="color-field">
            <span class="config-label">背景色</span>
            <div class="color-control">
              <input
                v-model="background"
                type="color"
                class="color-picker"
                data-testid="qr-bg-input"
              >
              <span class="mono-value">{{ background }}</span>
            </div>
          </label>
        </div>

        <div class="config-block">
          <div class="config-row">
            <label for="qr-level" class="config-label">容错级别</label>
            <button
              type="button"
              class="link-btn"
              @click="resetColors"
            >
              重置配色
            </button>
          </div>
          <select
            id="qr-level"
            v-model="errorCorrectionLevel"
            class="select-input"
            data-testid="qr-level-select"
          >
            <option
              v-for="item in QR_LEVEL_OPTIONS"
              :key="item.value"
              :value="item.value"
            >
              {{ item.label }} — {{ item.hint }}
            </option>
          </select>
        </div>
      </section>

      <section class="panel preview-panel" aria-label="二维码预览与下载">
        <div class="panel-header">
          <span class="panel-label">实时预览</span>
          <span class="meta-text">
            {{ canDownload ? `${size} × ${size} PNG` : '未生成' }}
          </span>
        </div>

        <div class="preview-stage">
          <div
            v-if="isEmpty"
            class="state-box"
            data-testid="qr-empty"
          >
            输入链接或文本后，此处将实时绘制二维码。
          </div>

          <div
            v-else-if="errorMessage"
            class="state-box is-error-box"
          >
            内容超出二维码可承载范围，请精简文本或降低容错级别。
          </div>

          <div v-else class="canvas-frame">
            <canvas
              ref="canvasRef"
              class="qr-canvas"
              data-testid="qr-canvas"
            />
          </div>
        </div>

        <button
          type="button"
          class="primary-btn"
          :disabled="!canDownload"
          data-testid="qr-download-btn"
          @click="handleDownload"
        >
          {{ downloaded ? '已开始下载 ✓' : '下载 PNG' }}
        </button>
      </section>
    </div>
  </div>
</template>

<style scoped>
.qr-tool {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.qr-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
}

.panel {
  padding: 20px;
  border-radius: 12px;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.panel-header,
.config-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.panel-label,
.config-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ghost-btn {
  padding: 6px 12px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  background-color: var(--bg-page);
  color: var(--text-primary);
  font-size: 13px;
  cursor: pointer;
  transition:
    border-color 0.15s ease,
    color 0.15s ease;
}

.ghost-btn:hover:not(:disabled) {
  border-color: var(--accent);
  color: var(--accent);
}

.ghost-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.link-btn {
  padding: 0;
  border: none;
  background: transparent;
  color: var(--accent);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.text-input {
  width: 100%;
  min-height: 112px;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid var(--border-color);
  background-color: var(--bg-page);
  color: var(--text-primary);
  font-size: 14px;
  line-height: 1.6;
  resize: vertical;
  outline: none;
  transition: border-color 0.15s ease;
}

.text-input:focus {
  border-color: var(--accent);
}

.text-input.is-error,
.text-input.is-error:focus {
  border-color: var(--danger);
}

.error-banner {
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid color-mix(in srgb, var(--danger) 45%, transparent);
  background-color: color-mix(in srgb, var(--danger) 10%, transparent);
  color: var(--danger);
  font-size: 13px;
  line-height: 1.5;
  word-break: break-word;
}

.config-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mono-value {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 13px;
  color: var(--text-muted);
}

.range-slider {
  width: 100%;
  accent-color: var(--accent);
  cursor: pointer;
}

.color-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.color-field {
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--border-color);
  background-color: var(--bg-page);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.color-control {
  display: flex;
  align-items: center;
  gap: 10px;
}

.color-picker {
  width: 34px;
  height: 28px;
  padding: 0;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  background: transparent;
  cursor: pointer;
}

.select-input {
  width: 100%;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  background-color: var(--bg-page);
  color: var(--text-primary);
  font-size: 13px;
  outline: none;
}

.select-input:focus {
  border-color: var(--accent);
}

.preview-panel {
  justify-content: space-between;
}

.meta-text {
  font-size: 12px;
  color: var(--text-muted);
}

.preview-stage {
  flex: 1;
  min-height: 280px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.canvas-frame {
  padding: 14px;
  border-radius: 12px;
  border: 1px solid var(--border-color);
  background-color: var(--bg-page);
  display: flex;
  align-items: center;
  justify-content: center;
  max-width: 100%;
}

.qr-canvas {
  display: block;
  max-width: 100%;
  height: auto !important;
  border-radius: 6px;
}

.state-box {
  width: 100%;
  min-height: 240px;
  padding: 20px;
  border-radius: 10px;
  border: 1px dashed var(--border-color);
  background-color: var(--bg-page);
  color: var(--text-muted);
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.state-box.is-error-box {
  border-color: color-mix(in srgb, var(--danger) 45%, transparent);
  color: var(--danger);
}

.primary-btn {
  width: 100%;
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  background-color: var(--accent);
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s ease;
}

.primary-btn:hover:not(:disabled) {
  opacity: 0.9;
}

.primary-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

@media (min-width: 900px) {
  .qr-grid {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  }
}
</style>
