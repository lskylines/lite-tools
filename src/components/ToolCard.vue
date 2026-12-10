<script setup lang="ts">
defineProps<{
  title: string
  description: string
  category: string
  statusText?: string
}>()

const emit = defineEmits<{
  select: []
}>()

function handleActivate() {
  emit('select')
}
</script>

<template>
  <article
    class="tool-card"
    tabindex="0"
    role="button"
    @click="handleActivate"
    @keydown.enter.prevent="handleActivate"
    @keydown.space.prevent="handleActivate"
  >
    <div class="card-meta">
      <span class="card-category">{{ category }}</span>
      <div class="card-meta-right">
        <span v-if="statusText" class="card-status">{{ statusText }}</span>
        <slot name="action" />
      </div>
    </div>

    <h2 class="card-title">{{ title }}</h2>
    <p class="card-desc">{{ description }}</p>
  </article>
</template>

<style scoped>
.tool-card {
  padding: 20px;
  border-radius: 12px;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  gap: 10px;
  cursor: pointer;
  transition:
    border-color 0.18s ease,
    transform 0.18s ease,
    background-color 0.2s ease;
}

.tool-card:hover,
.tool-card:focus-visible {
  outline: none;
  border-color: var(--accent);
  transform: translateY(-2px);
}

.card-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
}

.card-meta-right {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.card-category {
  padding: 2px 8px;
  border-radius: 9999px;
  background-color: color-mix(in srgb, var(--accent) 14%, transparent);
  color: var(--accent);
  font-weight: 600;
}

.card-status {
  color: var(--text-muted);
}

.card-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.card-desc {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--text-muted);
}
</style>
