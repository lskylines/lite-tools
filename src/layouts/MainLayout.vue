<script setup lang="ts">
import { useDark, useToggle } from '@vueuse/core'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useToolsStore } from '@/stores/tools.store'

const route = useRoute()
const router = useRouter()
const toolsStore = useToolsStore()

const isDark = useDark({
  storageKey: 'lite-tools-theme',
  valueDark: 'dark',
  valueLight: 'light',
})
const toggleDark = useToggle(isDark)

const isDrawerOpen = ref(false)

function openDrawer() {
  isDrawerOpen.value = true
}

function closeDrawer() {
  isDrawerOpen.value = false
}

function navigateTo(path: string) {
  if (path === '/') {
    toolsStore.clearSearch()
  }
  void router.push(path)
  closeDrawer()
}

function handleSearchInput(event: Event) {
  const value = (event.target as HTMLInputElement).value
  toolsStore.searchQuery = value
  if (value.trim() && route.path !== '/') {
    void router.push('/')
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isDrawerOpen.value) {
    closeDrawer()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="layout-shell">
    <div
      v-if="isDrawerOpen"
      class="drawer-backdrop"
      aria-hidden="true"
      @click="closeDrawer"
    />

    <aside
      class="sidebar"
      :class="{ 'is-open': isDrawerOpen }"
      aria-label="主导航"
    >
      <div class="sidebar-header">
        <button
          type="button"
          class="brand-button"
          @click="navigateTo('/')"
        >
          <span class="brand-dot" aria-hidden="true" />
          <span class="brand-name">LiteTools</span>
        </button>
        <button
          type="button"
          class="close-btn"
          aria-label="关闭导航菜单"
          @click="closeDrawer"
        >
          ✕
        </button>
      </div>

      <nav class="sidebar-nav">
        <button
          type="button"
          class="nav-item"
          :class="{ 'is-active': route.path === '/' }"
          data-testid="nav-home"
          @click="navigateTo('/')"
        >
          <span>全部工具</span>
        </button>

        <div class="nav-section-title">我的收藏</div>

        <template v-if="toolsStore.favoriteTools.length > 0">
          <button
            v-for="tool in toolsStore.favoriteTools"
            :key="`sidebar-fav-${tool.id}`"
            type="button"
            class="nav-item"
            :class="{ 'is-active': route.path === tool.path }"
            :data-testid="`sidebar-fav-${tool.id}`"
            @click="navigateTo(tool.path)"
          >
            <span class="nav-star" aria-hidden="true">★</span>
            <span class="truncate">{{ tool.name }}</span>
          </button>
        </template>
        <div v-else class="nav-empty" data-testid="sidebar-fav-empty">
          暂无收藏工具
        </div>

        <div class="nav-section-title">工具清单</div>

        <button
          v-for="tool in toolsStore.allTools"
          :key="tool.id"
          type="button"
          class="nav-item"
          :class="{ 'is-active': route.path === tool.path }"
          :data-testid="`nav-tool-${tool.id}`"
          @click="navigateTo(tool.path)"
        >
          <span class="truncate">{{ tool.name }}</span>
        </button>
      </nav>

      <div class="sidebar-footer">
        纯前端本地运行 · 无需登录
      </div>
    </aside>

    <div class="main-column">
      <header class="topbar">
        <div class="topbar-left">
          <button
            type="button"
            class="menu-btn"
            aria-label="打开导航菜单"
            :aria-expanded="isDrawerOpen"
            @click="openDrawer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          <div class="search-box">
            <svg class="search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              :value="toolsStore.searchQuery"
              type="text"
              class="search-input"
              placeholder="搜索工具名称或关键词..."
              aria-label="搜索工具"
              data-testid="search-input"
              @input="handleSearchInput"
            >
            <button
              v-if="toolsStore.searchQuery"
              type="button"
              class="search-clear"
              aria-label="清空搜索"
              data-testid="search-clear-btn"
              @click="toolsStore.clearSearch()"
            >
              ✕
            </button>
          </div>
        </div>

        <button
          type="button"
          class="theme-btn"
          :aria-label="isDark ? '切换到亮色模式' : '切换到暗黑模式'"
          @click="toggleDark()"
        >
          <span aria-hidden="true">{{ isDark ? '☀' : '☾' }}</span>
          <span class="theme-label">{{ isDark ? '亮色模式' : '暗黑模式' }}</span>
        </button>
      </header>

      <main class="main-content">
        <div class="content-container">
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.layout-shell {
  display: flex;
  min-height: 100vh;
  width: 100%;
  background-color: var(--bg-page);
  color: var(--text-primary);
}

.drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 30;
  background-color: rgba(0, 0, 0, 0.45);
}

.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: 40;
  width: 240px;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-card);
  border-right: 1px solid var(--border-color);
  transform: translateX(-100%);
  transition:
    transform 0.25s ease,
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.sidebar.is-open {
  transform: translateX(0);
}

.sidebar-header {
  height: 60px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--border-color);
}

.brand-button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
}

.brand-dot {
  width: 10px;
  height: 10px;
  border-radius: 9999px;
  background-color: var(--accent);
}

.brand-name {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.close-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
}

.sidebar-nav {
  flex: 1;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
}

.nav-section-title {
  margin: 14px 10px 6px;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-muted);
  letter-spacing: 0.04em;
}

.nav-empty {
  padding: 6px 12px;
  font-size: 12px;
  color: var(--text-muted);
}

.nav-item {
  width: 100%;
  padding: 10px 12px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--text-primary);
  text-align: left;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;
}

.nav-item:hover {
  background-color: var(--bg-page);
}

.nav-item.is-active {
  background-color: color-mix(in srgb, var(--accent) 14%, transparent);
  color: var(--accent);
  font-weight: 600;
}

.nav-star {
  color: var(--accent);
  font-size: 13px;
  flex-shrink: 0;
}

.sidebar-footer {
  padding: 14px 16px;
  border-top: 1px solid var(--border-color);
  font-size: 12px;
  color: var(--text-muted);
}

.main-column {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.topbar {
  position: sticky;
  top: 0;
  z-index: 20;
  height: 60px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background-color: var(--bg-card);
  border-bottom: 1px solid var(--border-color);
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.topbar-left {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.menu-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  background: transparent;
  color: var(--text-primary);
  cursor: pointer;
  flex-shrink: 0;
}

.search-box {
  position: relative;
  flex: 1;
  max-width: 360px;
  min-width: 0;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 11px;
  color: var(--text-muted);
  pointer-events: none;
}

.search-input {
  width: 100%;
  height: 36px;
  padding: 0 32px 0 34px;
  border: 1px solid var(--border-color);
  border-radius: 10px;
  background-color: var(--bg-page);
  color: var(--text-primary);
  font-size: 13px;
  outline: none;
  transition: border-color 0.15s ease;
}

.search-input::placeholder {
  color: var(--text-muted);
}

.search-input:focus {
  border-color: var(--accent);
}

.search-clear {
  position: absolute;
  right: 8px;
  width: 20px;
  height: 20px;
  padding: 0;
  border: none;
  border-radius: 9999px;
  background: transparent;
  color: var(--text-muted);
  font-size: 11px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.search-clear:hover {
  color: var(--text-primary);
}

.theme-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border: 1px solid var(--border-color);
  border-radius: 16px;
  background-color: var(--bg-page);
  color: var(--text-primary);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  flex-shrink: 0;
  transition:
    border-color 0.15s ease,
    color 0.15s ease;
}

.theme-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.theme-label {
  display: none;
}

.main-content {
  flex: 1;
  padding: 24px 16px 40px;
}

.content-container {
  width: 100%;
  max-width: 1024px;
  margin: 0 auto;
}

@media (min-width: 520px) {
  .theme-label {
    display: inline;
  }
}

@media (min-width: 768px) {
  .drawer-backdrop,
  .close-btn,
  .menu-btn {
    display: none;
  }

  .sidebar {
    position: sticky;
    top: 0;
    height: 100vh;
    flex-shrink: 0;
    transform: translateX(0);
  }

  .topbar {
    padding: 0 28px;
  }

  .main-content {
    padding: 32px 28px 48px;
  }
}
</style>
