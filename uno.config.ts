import { defineConfig, presetAttributify, presetUno } from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify(),
  ],
  theme: {
    colors: {
      page: 'var(--bg-page)',
      card: 'var(--bg-card)',
      primary: 'var(--text-primary)',
      muted: 'var(--text-muted)',
      line: 'var(--border-color)',
      accent: 'var(--accent)',
      danger: 'var(--danger)',
    },
  },
})
