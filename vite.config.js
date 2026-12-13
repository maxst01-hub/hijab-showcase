import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base keeps the build portable for GitHub Pages project sites
// (https://<user>.github.io/<repo>/) as well as user/organisation sites.
// Override with GH_PAGES_BASE=/repo-name/ when a custom base is required.
export default defineConfig({
  base: process.env.GH_PAGES_BASE || './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})
