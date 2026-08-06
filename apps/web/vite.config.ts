import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const srcPath = fileURLToPath(new URL('./src', import.meta.url))

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': srcPath,
      '@/app': `${srcPath}/app`,
      '@/assets': `${srcPath}/assets`,
      '@/components': `${srcPath}/components`,
      '@/features': `${srcPath}/features`,
      '@/hooks': `${srcPath}/hooks`,
      '@/layouts': `${srcPath}/layouts`,
      '@/lib': `${srcPath}/lib`,
      '@/pages': `${srcPath}/pages`,
      '@/providers': `${srcPath}/providers`,
      '@/routes': `${srcPath}/routes`,
      '@/services': `${srcPath}/services`,
      '@/store': `${srcPath}/store`,
      '@/styles': `${srcPath}/styles`,
      '@/types': `${srcPath}/types`,
      '@/utils': `${srcPath}/utils`,
    },
  },
})
