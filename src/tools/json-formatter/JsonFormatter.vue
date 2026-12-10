<script setup lang="ts">
import { computed, ref } from 'vue'
import CopyableBox from '@/components/CopyableBox.vue'
import { formatJson, SAMPLE_JSON } from './jsonFormatter.service'
import type { JsonFormatMode } from './jsonFormatter.service'

const rawInput = ref(SAMPLE_JSON)
const mode = ref<JsonFormatMode>('pretty-2')

const result = computed(() => formatJson(rawInput.value, mode.value))

const modeOptions: Array<{ value: JsonFormatMode, label: string }> = [
  { value: 'pretty-2', label: '美化（2 空格）' },
  { value: 'pretty-4', label: '美化（4 空格）' },
  { value: 'minify', label: '压缩单行' },
]

function fillSample() {
  rawInput.value = SAMPLE_JSON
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

      <button
        type="button"
        class="ghost-btn"
        data-testid="sample-btn"
        @click="fillSample"
      >
        填入示例
      </button>
    </section>

    <div class="editor-grid">
      <CopyableBox
        v-model="rawInput"
        title="原始 JSON"
        clearable
        min-height="280px"
        placeholder="在此粘贴或输入 JSON 字符串..."
        :error-message="result.errorMessage"
        input-test-id="json-input"
        error-test-id="json-error"
        clear-test-id="clear-btn"
      >
        <template #header-extra>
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
        </template>
      </CopyableBox>

      <CopyableBox
        :model-value="result.output"
        title="输出结果"
        readonly
        copyable
        preserve-whitespace
        copy-label="复制结果"
        min-height="280px"
        empty-text="在左侧输入任意 JSON 文本，此处将实时格式化并校验语法。"
        :error-box-text="result.status === 'error' ? '当前输入存在语法错误，请根据左侧红色提示修正后再复制。' : ''"
        output-test-id="json-output"
        empty-test-id="json-empty"
        copy-test-id="copy-btn"
      >
        <template #header-extra>
          <span v-if="result.status === 'valid'" class="meta-text">
            {{ result.lineCount }} 行 · {{ result.charCount }} 字符
          </span>
        </template>
      </CopyableBox>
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

.ghost-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.editor-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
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

.meta-text {
  font-size: 12px;
  color: var(--text-muted);
}

@media (min-width: 900px) {
  .editor-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
