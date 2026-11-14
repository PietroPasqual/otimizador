import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: { environment: 'node', include: ['scripts/study-discs.test.ts'], testTimeout: 3600000 },
})
