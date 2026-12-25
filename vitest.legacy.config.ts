import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

// İlk sürümün menüsüyle testler: hesap kurallarının değişmediğini kanıtlar.
const app = fileURLToPath(new URL('./app', import.meta.url))
const legacyMenu = fileURLToPath(new URL('./tests/fixtures/menu.legacy.json', import.meta.url))
export default defineConfig({
  resolve: { alias: [{ find: /^~\/data\/menu\.json$/, replacement: legacyMenu }, { find: '~', replacement: app }] },
  test: { include: ['tests/unit/legacy/**/*.test.ts'] },
})
