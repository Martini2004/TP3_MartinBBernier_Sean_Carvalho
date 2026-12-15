import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: './',

  // Pages à inclure lors de la compilation
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        martin: 'Martin.html',
        sean: 'Sean.html',
        zimu: 'Zimu.html'
      }
    }
  }
})
