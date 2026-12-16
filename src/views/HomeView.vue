<script setup lang="ts">
import { useRouter } from 'vue-router'
import ToolCard from '@/components/ToolCard.vue'
import { useToolsStore } from '@/stores/tools.store'
import type { Tool } from '@/tools/types'

const router = useRouter()
const toolsStore = useToolsStore()

function openTool(tool: Tool) {
  void router.push(tool.path)
}
</script>

<template>
  <div class="home-view">
    <section class="hero">
      <h1 class="hero-title">
        {{ toolsStore.normalizedQuery ? '搜索结果' : '全部工具' }}
      </h1>
      <p class="hero-subtitle">
        {{
          toolsStore.normalizedQuery
            ? `关键词「${toolsStore.searchQuery.trim()}」共匹配到 ${toolsStore.filteredTools.length} 个工具。`
            : '轻量、纯前端、打开即用的个人效率工具箱。所有数据仅在本地浏览器处理。'
        }}
      </p>
    </section>

    <template v-if="toolsStore.normalizedQuery">
      <section
        v-if="toolsStore.filteredTools.length > 0"
        class="tools-grid"
        aria-label="搜索结果列表"
        data-testid="search-results"
      >
        <ToolCard
          v-for="tool in toolsStore.filteredTools"
          :key="tool.id"
          :title="tool.name"
          :description="tool.description"
          :category="tool.category"
          @select="openTool(tool)"
        >
          <template #action>
            <button
              type="button"
              class="fav-btn"
              :class="{ 'is-active': toolsStore.isFavorite(tool.id) }"
              :aria-pressed="toolsStore.isFavorite(tool.id)"
              :aria-label="toolsStore.isFavorite(tool.id) ? `取消收藏 ${tool.name}` : `收藏 ${tool.name}`"
              :data-testid="`fav-btn-${tool.id}`"
              @click.stop="toolsStore.toggleFavorite(tool.id)"
            >
              {{ toolsStore.isFavorite(tool.id) ? '★' : '☆' }}
            </button>
          </template>
        </ToolCard>
      </section>

      <div
        v-else
        class="empty-state"
        role="status"
        data-testid="search-empty"
      >
        <p class="empty-title">没有找到匹配「{{ toolsStore.searchQuery.trim() }}」的工具</p>
        <p class="empty-hint">试试搜索「密码」「JSON」「二维码」或清除关键词查看全部工具。</p>
        <button
          type="button"
          class="clear-search-btn"
          data-testid="reset-search-btn"
          @click="toolsStore.clearSearch()"
        >
          清除搜索
        </button>
      </div>
    </template>

    <template v-else>
      <section class="section-block" aria-label="我的收藏" data-testid="favorites-section">
        <div class="section-header">
          <h2 class="section-title">我的收藏</h2>
          <span class="section-count">{{ toolsStore.favoriteTools.length }}</span>
        </div>

        <div
          v-if="toolsStore.favoriteTools.length > 0"
          class="tools-grid"
          data-testid="favorites-grid"
        >
          <ToolCard
            v-for="tool in toolsStore.favoriteTools"
            :key="`fav-${tool.id}`"
            :title="tool.name"
            :description="tool.description"
            :category="tool.category"
            @select="openTool(tool)"
          >
            <template #action>
              <button
                type="button"
                class="fav-btn is-active"
                aria-pressed="true"
                :aria-label="`取消收藏 ${tool.name}`"
                :data-testid="`fav-top-btn-${tool.id}`"
                @click.stop="toolsStore.toggleFavorite(tool.id)"
              >
                ★
              </button>
            </template>
          </ToolCard>
        </div>

        <div
          v-else
          class="favorites-empty"
          role="status"
          data-testid="favorites-empty"
        >
          暂无收藏工具，点击下方卡片右上角的 ☆ 即可将常用工具置顶到这里。
        </div>
      </section>

      <section class="section-block" aria-label="全部工具列表">
        <div class="section-header">
          <h2 class="section-title">全部工具</h2>
          <span class="section-count">{{ toolsStore.allTools.length }}</span>
        </div>

        <div class="tools-grid" data-testid="all-tools-grid">
          <ToolCard
            v-for="tool in toolsStore.allTools"
            :key="tool.id"
            :title="tool.name"
            :description="tool.description"
            :category="tool.category"
            @select="openTool(tool)"
          >
            <template #action>
              <button
                type="button"
                class="fav-btn"
                :class="{ 'is-active': toolsStore.isFavorite(tool.id) }"
                :aria-pressed="toolsStore.isFavorite(tool.id)"
                :aria-label="toolsStore.isFavorite(tool.id) ? `取消收藏 ${tool.name}` : `收藏 ${tool.name}`"
                :data-testid="`fav-btn-${tool.id}`"
                @click.stop="toolsStore.toggleFavorite(tool.id)"
              >
                {{ toolsStore.isFavorite(tool.id) ? '★' : '☆' }}
              </button>
            </template>
          </ToolCard>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.home-view {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.hero-title {
  margin: 0 0 8px;
  font-size: 26px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--text-primary);
}

.hero-subtitle {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-muted);
}

.section-block {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.section-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.section-count {
  padding: 1px 8px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 600;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  color: var(--text-muted);
}

.tools-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
}

.fav-btn {
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  background-color: var(--bg-page);
  color: var(--text-muted);
  font-size: 15px;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    border-color 0.15s ease,
    color 0.15s ease,
    background-color 0.15s ease;
}

.fav-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.fav-btn.is-active {
  border-color: color-mix(in srgb, var(--accent) 50%, transparent);
  background-color: color-mix(in srgb, var(--accent) 14%, transparent);
  color: var(--accent);
}

.favorites-empty {
  padding: 16px 18px;
  border-radius: 12px;
  border: 1px dashed var(--border-color);
  background-color: var(--bg-card);
  font-size: 13px;
  color: var(--text-muted);
}

.empty-state {
  padding: 36px 24px;
  border-radius: 12px;
  border: 1px dashed var(--border-color);
  background-color: var(--bg-card);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;
}

.empty-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}

.empty-hint {
  margin: 0;
  font-size: 13px;
  color: var(--text-muted);
}

.clear-search-btn {
  margin-top: 4px;
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  background-color: var(--accent);
  color: var(--text-on-accent);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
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
