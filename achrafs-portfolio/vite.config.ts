import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { portfolioSite } from './scripts/site-plugin.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), portfolioSite()],
})
