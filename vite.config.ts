import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'

const isGithubPages = process.env.GITHUB_PAGES === 'true'

export default defineConfig({
  base: isGithubPages ? '/nuit-de-l-info-2026/' : '/',

  server: {
    port: 3000,
  },

  resolve: {
    tsconfigPaths: true,
  },

  plugins: [
    tanstackStart({
      ...(isGithubPages
        ? {
            router: {
              basepath: '/nuit-de-l-info-2026',
            },
            spa: {
              enabled: true,
            },
          }
        : {}),
    }),

    // react's vite plugin must come after start's vite plugin
    viteReact(),
  ],
})
