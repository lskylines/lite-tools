<script setup lang="ts">
import { computed, ref } from 'vue'
import { useCopy } from '@/composables/useCopy'
import { formatJson, SAMPLE_JSON } from './jsonFormatter.service'
import type { JsonFormatMode } from './jsonFormatter.service'

const rawInput = ref(SAMPLE_JSON)
const mode = ref<JsonFormatMode>('pretty-2')

const result = computed(() => formatJson(rawInput.value, mode.value))
const hasError = computed(() => result.value.status === 'error')
const canCopy = computed(() => result.value.status === 'valid' && result.value.output.length > 0)

const { copied, copyError, copy } = useCopy(1500)

const modeOptions: Array<{ value: JsonFormatMode, label: string }> = [
  { value: 'pretty-2', label: '美化（2 空格）' },
  { value: 'pretty-4', label: '美化（4 空格）' },
  { value: 'minify', label: '压缩单行' },
]

function fillSample() {
  rawInput.value = SAMPLE_JSON
}

function clearInput() {
  rawInput.value = ''
}

async function handleCopy() {
  if (!canCopy.value) return
  await copy(result.value.output)
}
</script>

<template>
  <div class="json-tool">
    <section class="toolbar" aria-label="格式化模式切换">
      <div class="mode-group" role="group" aria-label="输出格式">
        <button
          v-for="item in modeOptions"
          :key="item.value"
          type="button"
          class="mode-btn"
          :class="{ 'is-active': mode === item.value }"
          :data-testid="`mode-${item.value}`"
          @click="mode = item.value"
        >
          {{ item.label }}
        </button>
      </div>

      <div class="toolbar-actions">
        <button
          type="button"
          class="ghost-btn"
          data-testid="sample-btn"
          @click="fillSample"
        >
          填入示例
        </button>
        <button
          type="button"
          class="ghost-btn"
          :disabled="!rawInput"
          data-testid="clear-btn"
          @click="clearInput"
        >
          清空
        </button>
      </div>
    </section>

    <div class="editor-grid">
      <section class="panel" aria-label="JSON 输入">
        <div class="panel-header">
          <label for="json-input" class="panel-label">原始 JSON</label>
          <span
            class="status-pill"
            :class="`is-${result.status}`"
            data-testid="json-status"
          >
            {{
              result.status === 'valid'
                ? '格式正确'
                : result.status === 'error'
                  ? '语法错误'
                  : '等待输入'
            }}
          </span>
        </div>

        <textarea
          id="json-input"
          v-model="rawInput"
          class="code-area"
          :class="{ 'is-error': hasError }"
          spellcheck="false"
          placeholder="在此粘贴或输入 JSON 字符串..."
          data-testid="json-input"
        />

        <div
          v-if="hasError"
          class="error-banner"
          role="alert"
          data-testid="json-error"
        >
          {{ result.errorMessage }}
        </div>
      </section>

      <section class="panel" aria-label="格式化结果">
        <div class="panel-header">
          <span class="panel-label">输出结果</span>
          <div class="output-meta">
            <span v-if="result.status === 'valid'" class="meta-text">
              {{ result.lineCount }} 行 · {{ result.charCount }} 字符
            </span>
            <button
              type="button"
              class="copy-btn"
              :class="{ 'is-copied': copied }"
              :disabled="!canCopy"
              data-testid="copy-btn"
              @click="handleCopy"
            >
              {{ copied ? '已复制 ✓' : '复制结果' }}
            </button>
          </div>
        </div>

        <pre
          v-if="result.status === 'valid'"
          class="code-output"
          data-testid="json-output"
        ><code>{{ result.output }}</code></pre>

        <div
          v-else-if="result.status === 'empty'"
          class="state-box"
          data-testid="json-empty"
        >
          在左侧输入任意 JSON 文本，此处将实时格式化并校验语法。
        </div>

        <div
          v-else
          class="state-box is-error-box"
        >
          当前输入存在语法错误，请根据左侧红色提示修正后再复制。
        </div>

        <div
          v-if="copyError"
          class="error-banner"
          role="alert"
        >
          {{ copyError }}
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.json-tool {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.mode-group {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px;
  border-radius: 10px;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  flex-wrap: wrap;
}

.mode-btn {
  padding: 6px 12px;
  border: none;
  border-radius: 7px;
  background: transparent;
  color: var(--text-muted);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;
}

.mode-btn:hover {
  color: var(--text-primary);
}

.mode-btn.is-active {
  background-color: color-mix(in srgb, var(--accent) 16%, transparent);
  color: var(--accent);
  font-weight: 600;
}

.toolbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ghost-btn {
  padding: 7px 12px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  background-color: var(--bg-card);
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

.editor-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
}

.panel {
  padding: 18px;
  border-radius: 12px;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.panel-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.status-pill {
  padding: 2px 10px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 600;
  border: 1px solid var(--border-color);
  color: var(--text-muted);
  background-color: var(--bg-page);
}

.status-pill.is-valid {
  color: var(--accent);
  border-color: color-mix(in srgb, var(--accent) 40%, transparent);
  background-color: color-mix(in srgb, var(--accent) 12%, transparent);
}

.status-pill.is-error {
  color: var(--danger);
  border-color: color-mix(in srgb, var(--danger) 40%, transparent);
  background-color: color-mix(in srgb, var(--danger) 12%, transparent);
}

.output-meta {
  display: flex;
  align-items: center;
  gap: 10px;
}

.meta-text {
  font-size: 12px;
  color: var(--text-muted);
}

.copy-btn {
  padding: 6px 12px;
  border: none;
  border-radius: 8px;
  background-color: var(--accent);
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s ease;
}

:global(html.dark) .copy-btn {
  color: #0f172a;
}

.copy-btn:hover:not(:disabled) {
  opacity: 0.9;
}

.copy-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.code-area {
  width: 100%;
  min-height: 280px;
  padding: 14px;
  border-radius: 10px;
  border: 1px solid var(--border-color);
  background-color: var(--bg-page);
  color: var(--text-primary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 13px;
  line-height: 1.6;
  resize: vertical;
  outline: none;
  transition: border-color 0.15s ease;
}

.code-area:focus {
  border-color: var(--accent);
}

.code-area.is-error,
.code-area.is-error:focus {
  border-color: var(--danger);
}

.code-output {
  margin: 0;
  min-height: 280px;
  max-height: 480px;
  padding: 14px;
  border-radius: 10px;
  border: 1px solid var(--border-color);
  background-color: var(--bg-page);
  color: var(--text-primary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 13px;
  line-height: 1.6;
  overflow: auto;
  white-space: pre-wrap;
  word-break: break-word;
}

.state-box {
  min-height: 280px;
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

@media (min-width: 900px) {
  .editor-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
