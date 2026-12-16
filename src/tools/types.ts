import type { Component } from 'vue'

export interface Tool {
  id: string
  name: string
  path: string
  category: string
  description: string
  keywords: string[]
  component: () => Promise<Component>
}
