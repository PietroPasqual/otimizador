import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: { environment: 'node', include: ['scripts/dossier.test.ts'], testTimeout: 600000 },
})
