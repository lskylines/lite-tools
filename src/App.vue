<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'
import { useToolsStore } from '@/stores/tools.store'
import { findToolById } from '@/tools'

const route = useRoute()
const router = useRouter()
const toolsStore = useToolsStore()

const currentTool = computed(() => {
  const toolId = route.meta.toolId
  return typeof toolId === 'string' ? findToolById(toolId) : undefined
})

const isCurrentFavorite = computed(() =>
  currentTool.value ? toolsStore.isFavorite(currentTool.value.id) : false,
)

function goHome() {
  void router.push('/')
}
</script>

<template>
  <MainLayout>
    <section v-if="currentTool" class="tool-hero">
      <div class="tool-hero-top">
        <div class="tool-title-group">
          <h1 class="tool-title">{{ currentTool.name }}</h1>
          <span class="tool-category">{{ currentTool.category }}</span>
        </div>

        <div class="tool-hero-actions">
          <button
            type="button"
            class="action-btn"
            :class="{ 'is-active': isCurrentFavorite }"
            :aria-pressed="isCurrentFavorite"
            data-testid="tool-fav-btn"
            @click="toolsStore.toggleFavorite(currentTool.id)"
          >
            <span>{{ isCurrentFavorite ? '★' : '☆' }}</span>
            <span>{{ isCurrentFavorite ? '已收藏' : '收藏' }}</span>
          </button>

          <button
            type="button"
            class="action-btn"
            data-testid="back-home-btn"
            @click="goHome"
          >
            返回全部工具
          </button>
        </div>
      </div>

      <p class="tool-subtitle">{{ currentTool.description }}</p>
    </section>

    <RouterView />
  </MainLayout>
</template>

<style scoped>
.tool-hero {
  margin-bottom: 24px;
}

.tool-hero-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.tool-title-group {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.tool-title {
  margin: 0;
  font-size: 26px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--text-primary);
}

.tool-category {
  padding: 2px 10px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 600;
  background-color: color-mix(in srgb, var(--accent) 14%, transparent);
  color: var(--accent);
}

.tool-hero-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  background-color: var(--bg-card);
  color: var(--text-muted);
  font-size: 13px;
  cursor: pointer;
  transition:
    border-color 0.15s ease,
    color 0.15s ease,
    background-color 0.15s ease;
}

.action-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.action-btn.is-active {
  border-color: color-mix(in srgb, var(--accent) 50%, transparent);
  background-color: color-mix(in srgb, var(--accent) 14%, transparent);
  color: var(--accent);
  font-weight: 600;
}

.tool-subtitle {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-muted);
}
</style>
