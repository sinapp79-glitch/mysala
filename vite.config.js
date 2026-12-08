import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import fs from 'node:fs'
import path from 'node:path'

// Inlines the built JS, CSS and favicon into dist/index.html so the whole
// app ships as one self-contained file (works from file://, no assets dir).
function inlineSingleFile() {
  let outDir = 'dist'
  const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

  return {
    name: 'inline-single-file',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      const dir = path.resolve(process.cwd(), outDir)
      const indexPath = path.join(dir, 'index.html')
      if (!fs.existsSync(indexPath)) return

      let html = fs.readFileSync(indexPath, 'utf8')

      const assetsDir = path.join(dir, 'assets')
      if (fs.existsSync(assetsDir)) {
        for (const file of fs.readdirSync(assetsDir)) {
          const ext = path.extname(file)
          const content = fs.readFileSync(path.join(assetsDir, file), 'utf8')
          const ref = escapeRe(file)

          if (ext === '.css') {
            const re = new RegExp(`<link[^>]*href="[^"]*${ref}"[^>]*>`)
            html = html.replace(re, () => `<style>\n${content}\n</style>`)
          } else if (ext === '.js') {
            const re = new RegExp(`<script[^>]*src="[^"]*${ref}"[^>]*></script>`)
            const safe = content.replace(/<\/script/gi, '<\\/script')
            html = html.replace(re, () => `<script type="module">\n${safe}\n</script>`)
          }
        }
        html = html.replace(/<link[^>]*rel="modulepreload"[^>]*>/g, '')
        fs.rmSync(assetsDir, { recursive: true, force: true })
      }

      // Inline the favicon as a data URI to keep a single file.
      const favicon = path.join(dir, 'favicon.svg')
      if (fs.existsSync(favicon)) {
        const data = fs.readFileSync(favicon, 'base64')
        html = html.replace(
          /<link[^>]*rel="icon"[^>]*>/,
          `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,${data}" />`,
        )
      }

      fs.writeFileSync(indexPath, html)
      const kb = (fs.statSync(indexPath).size / 1024).toFixed(1)
      console.log(`\n  \x1b[32m✓ single-file build\x1b[0m  ${path.join(outDir, 'index.html')} (${kb} kB)`)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), inlineSingleFile()],
  base: './',
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 100_000,
  },
})
