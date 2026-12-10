<script setup lang="ts">
import { computed, ref } from 'vue'
import ToolCard from '@/components/ToolCard.vue'
import MainLayout from '@/layouts/MainLayout.vue'
import JsonFormatter from '@/tools/json-formatter/JsonFormatter.vue'
import QrCodeGenerator from '@/tools/qr-code-generator/QrCodeGenerator.vue'
import TokenGenerator from '@/tools/token-generator/TokenGenerator.vue'

interface MockTool {
  id: string
  name: string
  category: string
  chapter: string
  ready: boolean
  description: string
}

const mockTools: MockTool[] = [
  {
    id: 'token-generator',
    name: 'Token / 密码生成器',
    category: '计算类',
    chapter: '已上线',
    ready: true,
    description: '按长度与字符集实时生成高强度随机字符串或密码，支持一键刷新。',
  },
  {
    id: 'json-formatter',
    name: 'JSON 格式化与校验器',
    category: '校验转换类',
    chapter: '已上线',
    ready: true,
    description: '实时格式化与压缩 JSON，精准提示语法错误位置并支持一键复制。',
  },
  {
    id: 'qr-code-generator',
    name: '二维码生成器',
    category: '生成类',
    chapter: '已上线',
    ready: true,
    description: '输入链接或文本即时绘制高清二维码，可配置颜色、容错级别并下载 PNG。',
  },
]

const activeId = ref('home')

const selectedTool = computed(() => mockTools.find(item => item.id === activeId.value) ?? null)

function handleSelect(id: string) {
  activeId.value = id
}
</script>

<template>
  <MainLayout
    :nav-items="mockTools"
    :active-id="activeId"
    @select="handleSelect"
  >
    <section class="hero">
      <div class="hero-top">
        <h1 class="hero-title">
          {{ selectedTool ? selectedTool.name : '全部工具' }}
        </h1>
        <button
          v-if="selectedTool"
          type="button"
          class="hero-back-btn"
          @click="handleSelect('home')"
        >
          返回全部工具
        </button>
      </div>
      <p class="hero-subtitle">
        {{
          selectedTool
            ? selectedTool.description
            : '轻量、纯前端、打开即用的个人效率工具箱。所有数据仅在本地浏览器处理。'
        }}
      </p>
    </section>

    <TokenGenerator v-if="selectedTool?.id === 'token-generator'" />

    <JsonFormatter v-else-if="selectedTool?.id === 'json-formatter'" />

    <QrCodeGenerator v-else-if="selectedTool?.id === 'qr-code-generator'" />

    <section v-else class="tools-grid" aria-label="工具列表">
      <ToolCard
        v-for="tool in mockTools"
        :key="tool.id"
        :title="tool.name"
        :description="tool.description"
        :category="tool.category"
        :status-text="tool.chapter"
        @select="handleSelect(tool.id)"
      />
    </section>
  </MainLayout>
</template>

<style scoped>
.hero {
  margin-bottom: 24px;
}

.hero-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.hero-title {
  margin: 0;
  font-size: 26px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--text-primary);
}

.hero-back-btn {
  padding: 6px 12px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  background-color: var(--bg-card);
  color: var(--text-muted);
  font-size: 13px;
  cursor: pointer;
  transition:
    border-color 0.15s ease,
    color 0.15s ease;
}

.hero-back-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.hero-subtitle {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-muted);
}

.tools-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
}

@media (min-width: 640px) {
  .tools-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .tools-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
