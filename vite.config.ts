import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
  worker: { format: 'es' },
  server: {
    // Em produção quem responde /api/zzz/:uid é a Pages Function em functions/api/zzz/[uid].ts.
    proxy: {
      '/api/zzz': {
        target: 'https://enka.network',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/zzz\/(\d+).*$/, '/api/zzz/uid/$1'),
        headers: { 'User-Agent': 'otimizador-zzz/1.0 (dev)' },
      },
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
    testTimeout: 60000,
  },
})
