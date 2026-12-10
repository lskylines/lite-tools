<script setup lang="ts">
import { computed, useId } from 'vue'
import { useCopy } from '@/composables/useCopy'

const props = withDefaults(defineProps<{
  title: string
  readonly?: boolean
  copyable?: boolean
  clearable?: boolean
  monospace?: boolean
  preserveWhitespace?: boolean
  placeholder?: string
  emptyText?: string
  errorMessage?: string
  errorBoxText?: string
  minHeight?: string
  copyLabel?: string
  inputTestId?: string
  outputTestId?: string
  emptyTestId?: string
  errorTestId?: string
  copyTestId?: string
  clearTestId?: string
}>(), {
  readonly: false,
  copyable: false,
  clearable: false,
  monospace: true,
  preserveWhitespace: false,
  placeholder: '',
  emptyText: '暂无内容',
  errorMessage: '',
  errorBoxText: '',
  minHeight: '140px',
  copyLabel: '复制',
})

const emit = defineEmits<{
  clear: []
}>()

const modelValue = defineModel<string>({ default: '' })

const fieldId = useId()
const { copied, copyError, copy } = useCopy(1500)

const hasError = computed(() => Boolean(props.errorMessage))
const canCopy = computed(() => props.copyable && !hasError.value && modelValue.value.length > 0)

async function handleCopy() {
  if (!canCopy.value) return
  await copy(modelValue.value)
}

function handleClear() {
  modelValue.value = ''
  emit('clear')
}
</script>

<template>
  <section class="copyable-box" :aria-label="title">
    <div class="box-header">
      <label v-if="!readonly" :for="fieldId" class="box-title">{{ title }}</label>
      <span v-else class="box-title">{{ title }}</span>

      <div class="box-actions">
        <slot name="header-extra" />

        <button
          v-if="clearable && !readonly"
          type="button"
          class="ghost-btn"
          :disabled="!modelValue"
          :data-testid="clearTestId"
          @click="handleClear"
        >
          清空
        </button>

        <button
          v-if="copyable"
          type="button"
          class="copy-btn"
          :disabled="!canCopy"
          :data-testid="copyTestId"
          @click="handleCopy"
        >
          {{ copied ? '已复制 ✓' : copyLabel }}
        </button>
      </div>
    </div>

    <template v-if="readonly">
      <div
        v-if="errorBoxText"
        class="state-box is-error-box"
        :style="{ minHeight }"
      >
        {{ errorBoxText }}
      </div>

      <pre
        v-else-if="modelValue && preserveWhitespace"
        class="box-output is-pre"
        :class="{ 'is-mono': monospace }"
        :style="{ minHeight }"
        :data-testid="outputTestId"
      ><code>{{ modelValue }}</code></pre>

      <div
        v-else-if="modelValue"
        class="box-output"
        :class="{ 'is-mono': monospace }"
        :data-testid="outputTestId"
      >
        {{ modelValue }}
      </div>

      <div
        v-else
        class="state-box"
        role="status"
        :style="{ minHeight }"
        :data-testid="emptyTestId"
      >
        {{ emptyText }}
      </div>
    </template>

    <textarea
      v-else
      :id="fieldId"
      v-model="modelValue"
      class="box-textarea"
      :class="{ 'is-error': hasError, 'is-mono': monospace }"
      :style="{ minHeight }"
      spellcheck="false"
      :placeholder="placeholder"
      :data-testid="inputTestId"
    />

    <div
      v-if="errorMessage"
      class="error-banner"
      role="alert"
      :data-testid="errorTestId"
    >
      {{ errorMessage }}
    </div>

    <div
      v-if="copyError"
      class="error-banner"
      role="alert"
    >
      {{ copyError }}
    </div>

    <div v-if="$slots.footer" class="box-footer">
      <slot name="footer" />
    </div>
  </section>
</template>

<style scoped>
.copyable-box {
  padding: 18px 20px;
  border-radius: 12px;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.box-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.box-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.box-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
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

.copy-btn {
  padding: 6px 12px;
  border: none;
  border-radius: 8px;
  background-color: var(--accent);
  color: var(--text-on-accent);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s ease;
}

.copy-btn:hover:not(:disabled) {
  opacity: 0.9;
}

.copy-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.box-textarea {
  width: 100%;
  padding: 14px;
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

.box-textarea:focus {
  border-color: var(--accent);
}

.box-textarea.is-error,
.box-textarea.is-error:focus {
  border-color: var(--danger);
}

.box-output {
  margin: 0;
  padding: 16px;
  border-radius: 10px;
  border: 1px solid var(--border-color);
  background-color: var(--bg-page);
  color: var(--text-primary);
  font-size: 15px;
  line-height: 1.6;
  word-break: break-all;
  user-select: all;
}

.box-output.is-pre {
  max-height: 480px;
  font-size: 13px;
  overflow: auto;
  white-space: pre-wrap;
  word-break: break-word;
  user-select: text;
}

.is-mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

.box-textarea.is-mono {
  font-size: 13px;
}

.state-box {
  padding: 20px 16px;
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

.box-footer {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
</style>
