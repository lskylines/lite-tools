<script setup lang="ts">
import { useDark, useToggle } from '@vueuse/core'
import { onBeforeUnmount, onMounted, ref } from 'vue'

export interface NavItem {
  id: string
  name: string
  category: string
}

defineProps<{
  navItems: NavItem[]
  activeId: string
}>()

const emit = defineEmits<{
  select: [id: string]
}>()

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

function handleSelect(id: string) {
  emit('select', id)
  closeDrawer()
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
          @click="handleSelect('home')"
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
          :class="{ 'is-active': activeId === 'home' }"
          @click="handleSelect('home')"
        >
          <span>全部工具</span>
        </button>

        <div class="nav-section-title">MVP 工具列表</div>

        <button
          v-for="item in navItems"
          :key="item.id"
          type="button"
          class="nav-item"
          :class="{ 'is-active': activeId === item.id }"
          @click="handleSelect(item.id)"
        >
          <span class="truncate">{{ item.name }}</span>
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
          <span class="topbar-title">个人效率小工具箱</span>
        </div>

        <button
          type="button"
          class="theme-btn"
          :aria-label="isDark ? '切换到亮色模式' : '切换到暗黑模式'"
          @click="toggleDark()"
        >
          <span aria-hidden="true">{{ isDark ? '☀' : '☾' }}</span>
          <span>{{ isDark ? '亮色模式' : '暗黑模式' }}</span>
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
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background-color: var(--bg-card);
  border-bottom: 1px solid var(--border-color);
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.topbar-left {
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

.topbar-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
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

.main-content {
  flex: 1;
  padding: 24px 16px 40px;
}

.content-container {
  width: 100%;
  max-width: 1024px;
  margin: 0 auto;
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
