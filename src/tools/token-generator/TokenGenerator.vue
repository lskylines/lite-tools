<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  buildCharset,
  evaluateTokenStrength,
  generateToken,
  MAX_TOKEN_LENGTH,
  MIN_TOKEN_LENGTH,
} from './tokenGenerator.service'

const length = ref(32)
const withUppercase = ref(true)
const withLowercase = ref(true)
const withNumbers = ref(true)
const withSymbols = ref(false)
const refreshSeed = ref(0)

const charsetSize = computed(() =>
  buildCharset({
    withUppercase: withUppercase.value,
    withLowercase: withLowercase.value,
    withNumbers: withNumbers.value,
    withSymbols: withSymbols.value,
  }).length,
)

const token = computed(() => {
  void refreshSeed.value
  return generateToken({
    length: length.value,
    withUppercase: withUppercase.value,
    withLowercase: withLowercase.value,
    withNumbers: withNumbers.value,
    withSymbols: withSymbols.value,
  })
})

const strength = computed(() => evaluateTokenStrength(length.value, charsetSize.value))

function regenerate() {
  refreshSeed.value += 1
}
</script>

<template>
  <div class="token-tool">
    <section class="panel result-panel" aria-label="生成结果">
      <div class="result-header">
        <span class="panel-label">生成结果</span>
        <div class="status-badges">
          <span class="badge">{{ token.length }} 字符</span>
          <span class="badge" :class="`is-${strength.level}`">
            强度：{{ strength.label }}
          </span>
        </div>
      </div>

      <div
        v-if="token"
        class="token-output"
        data-testid="token-output"
      >
        {{ token }}
      </div>
      <div
        v-else
        class="token-empty"
        role="status"
        data-testid="token-empty"
      >
        请至少开启一种字符类型以生成 Token 或密码。
      </div>

      <div class="result-actions">
        <button
          type="button"
          class="primary-btn"
          :disabled="!token"
          data-testid="regenerate-btn"
          @click="regenerate"
        >
          重新生成
        </button>
      </div>
    </section>

    <section class="panel controls-panel" aria-label="生成配置">
      <div class="length-control">
        <div class="length-header">
          <label for="token-length" class="panel-label">长度</label>
          <span class="length-value" data-testid="length-value">{{ length }}</span>
        </div>
        <input
          id="token-length"
          v-model.number="length"
          type="range"
          class="length-slider"
          :min="MIN_TOKEN_LENGTH"
          :max="MAX_TOKEN_LENGTH"
        >
        <div class="length-ticks">
          <span>{{ MIN_TOKEN_LENGTH }}</span>
          <span>64</span>
          <span>{{ MAX_TOKEN_LENGTH }}</span>
        </div>
      </div>

      <div class="options-grid">
        <label class="option-card" :class="{ 'is-checked': withUppercase }">
          <input v-model="withUppercase" type="checkbox" class="option-checkbox">
          <div class="option-text">
            <span class="option-title">大写字母</span>
            <span class="option-sample">A - Z</span>
          </div>
        </label>

        <label class="option-card" :class="{ 'is-checked': withLowercase }">
          <input v-model="withLowercase" type="checkbox" class="option-checkbox">
          <div class="option-text">
            <span class="option-title">小写字母</span>
            <span class="option-sample">a - z</span>
          </div>
        </label>

        <label class="option-card" :class="{ 'is-checked': withNumbers }">
          <input v-model="withNumbers" type="checkbox" class="option-checkbox">
          <div class="option-text">
            <span class="option-title">数字</span>
            <span class="option-sample">0 - 9</span>
          </div>
        </label>

        <label class="option-card" :class="{ 'is-checked': withSymbols }">
          <input v-model="withSymbols" type="checkbox" class="option-checkbox">
          <div class="option-text">
            <span class="option-title">特殊符号</span>
            <span class="option-sample">!@#$%...</span>
          </div>
        </label>
      </div>
    </section>
  </div>
</template>

<style scoped>
.token-tool {
  display: flex;
  flex-direction: column;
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
}

.result-header,
.length-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.panel-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.status-badges {
  display: flex;
  align-items: center;
  gap: 8px;
}

.badge {
  padding: 2px 10px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 600;
  background-color: var(--bg-page);
  color: var(--text-muted);
  border: 1px solid var(--border-color);
}

.badge.is-strong,
.badge.is-very-strong {
  color: var(--accent);
  border-color: color-mix(in srgb, var(--accent) 40%, transparent);
  background-color: color-mix(in srgb, var(--accent) 12%, transparent);
}

.badge.is-weak {
  color: var(--danger);
  border-color: color-mix(in srgb, var(--danger) 40%, transparent);
  background-color: color-mix(in srgb, var(--danger) 12%, transparent);
}

.token-output {
  padding: 16px;
  border-radius: 10px;
  background-color: var(--bg-page);
  border: 1px solid var(--border-color);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 16px;
  line-height: 1.6;
  color: var(--text-primary);
  word-break: break-all;
  user-select: all;
}

.token-empty {
  padding: 20px 16px;
  border-radius: 10px;
  background-color: var(--bg-page);
  border: 1px dashed var(--border-color);
  font-size: 14px;
  color: var(--text-muted);
  text-align: center;
}

.result-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.primary-btn {
  padding: 9px 18px;
  border: none;
  border-radius: 8px;
  background-color: var(--accent);
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s ease;
}

:global(html.dark) .primary-btn {
  color: #0f172a;
}

.primary-btn:hover:not(:disabled) {
  opacity: 0.9;
}

.primary-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.length-control {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.length-value {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 15px;
  font-weight: 700;
  color: var(--accent);
}

.length-slider {
  width: 100%;
  accent-color: var(--accent);
  cursor: pointer;
}

.length-ticks {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--text-muted);
}

.options-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
}

.option-card {
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid var(--border-color);
  background-color: var(--bg-page);
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: border-color 0.15s ease;
}

.option-card.is-checked {
  border-color: var(--accent);
}

.option-checkbox {
  width: 16px;
  height: 16px;
  accent-color: var(--accent);
  cursor: pointer;
  flex-shrink: 0;
}

.option-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.option-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.option-sample {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
  color: var(--text-muted);
}

@media (min-width: 640px) {
  .options-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
