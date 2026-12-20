import react from '@vitejs/plugin-react'
import { defineConfig, transformWithOxc } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  build: {
    outDir: 'D:/FS/Development/ReactProject/ShopPOSBuild',
    emptyOutDir: true,
  },
  optimizeDeps: {
    rolldownOptions: {
      moduleTypes: {
        '.js': 'jsx',
      },
    },
  },
  plugins: [
    {
      name: 'treat-js-files-as-jsx',
      enforce: 'pre',
      async transform(code, id) {
        if (!/[/\\]src[/\\].*\.js$/.test(id)) return null
        return transformWithOxc(code, id, {
          lang: 'jsx',
          jsx: {
            runtime: 'automatic',
            development: command === 'serve',
            refresh: command === 'serve',
          },
        })
      },
    },
    react(),
  ],
}))
