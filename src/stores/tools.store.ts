import { useStorage } from '@vueuse/core'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { tools } from '@/tools'
import type { Tool } from '@/tools/types'

export const useToolsStore = defineStore('tools', () => {
  const favoriteIds = useStorage<string[]>('lite-tools-favorites', [])
  const searchQuery = ref('')

  const normalizedQuery = computed(() => searchQuery.value.trim().toLowerCase())

  const favoriteTools = computed<Tool[]>(() =>
    favoriteIds.value
      .map(id => tools.find(tool => tool.id === id))
      .filter((tool): tool is Tool => Boolean(tool)),
  )

  const filteredTools = computed<Tool[]>(() => {
    const query = normalizedQuery.value
    if (!query) {
      return tools
    }

    return tools.filter((tool) => {
      const haystack = [
        tool.name,
        tool.category,
        tool.description,
        ...tool.keywords,
      ].join(' ').toLowerCase()

      return haystack.includes(query)
    })
  })

  function isFavorite(toolId: string): boolean {
    return favoriteIds.value.includes(toolId)
  }

  function toggleFavorite(toolId: string): void {
    if (isFavorite(toolId)) {
      favoriteIds.value = favoriteIds.value.filter(id => id !== toolId)
    }
    else {
      favoriteIds.value = [...favoriteIds.value, toolId]
    }
  }

  function clearSearch(): void {
    searchQuery.value = ''
  }

  return {
    allTools: tools,
    favoriteIds,
    searchQuery,
    normalizedQuery,
    favoriteTools,
    filteredTools,
    isFavorite,
    toggleFavorite,
    clearSearch,
  }
})
