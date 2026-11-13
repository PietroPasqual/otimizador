import { defineConfig, type Plugin } from 'vitest/config'
import react from '@vitejs/plugin-react'

/**
 * Pré-carrega as fontes que aparecem já na primeira tela (texto normal e títulos em itálico), para o texto não trocar de
 * fonte depois de pintar. Só o recorte latino: os outros só baixam se a página usar um caractere deles.
 */
function preloadFonts(): Plugin {
  const critical = [/^archivo-normal-400-900-latin-(?!ext)/, /^barlow-condensed-italic-(800|900)-latin-(?!ext)/]
  return {
    name: 'preload-fonts',
    apply: 'build',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html
      const base = process.env.BASE_PATH ?? '/'
      return Object.keys(ctx.bundle)
        .filter((f) => f.endsWith('.woff2') && critical.some((re) => re.test(f.replace(/^.*\//, ''))))
        .map((f) => ({ tag: 'link', attrs: { rel: 'preload', href: `${base}${f}`, as: 'font', type: 'font/woff2', crossorigin: '' }, injectTo: 'head' as const }))
    },
  }
}

export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), preloadFonts()],
  worker: { format: 'es' },
  build: {
    rolldownOptions: {
      output: {
        // React e os dados do jogo mudam muito menos que o código do site: em partes separadas, uma atualização do site
        // não obriga o navegador a baixar tudo de novo
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/, priority: 2 },
            { name: 'dados', test: /src[\\/]games[\\/]zzz[\\/]data[\\/].*\.json$/, priority: 1 },
          ],
        },
      },
    },
  },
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
