import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

// Güncel menü (app/data/menu.json) ile testler.
export default defineConfig({
  resolve: { alias: { '~': fileURLToPath(new URL('./app', import.meta.url)) } },
  test: { include: ['tests/unit/**/*.test.ts'], exclude: ['tests/unit/legacy/**'] },
})
