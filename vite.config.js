import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { looks, pages, site } from './src/pages.js'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** index.html is the template for every page: this fills in the title, description and page id, and fixes the paths for its folder. */
function render(html, p) {
  const root = p.path ? '../'.repeat(p.path.split('/').length - 1) : './'
  const attrs = `data-page="${p.id}"${p.slug ? ` data-slug="${p.slug}"` : ''} data-look="${p.look}" data-root="${root}"`
  return html
    .replace('<html lang="en">', () => `<html lang="en" ${attrs}>`)
    .replace(/(html\{background:|name="theme-color" content=")#[0-9a-f]+/g, (_, a) => a + looks[p.look])
    .replace(/<title>[^<]*/, () => `<title>${esc(p.title)}`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + esc(p.text))
    .replace(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + esc(p.title))
    .replace(/(<meta property="og:description" content=")[^"]*/, (_, a) => a + esc(p.text))
    .replace(/(src|href)="\.\//g, (_, a) => `${a}="${root}`)
    .replace('<meta property="og:type"', (tag) => `<link rel="canonical" href="${site}${p.path}" />
    <meta property="og:url" content="${site}${p.path}" />
    <meta property="og:image" content="${site}share.jpg" />
    ${tag}`)
}

function multiPage() {
  let cfg
  return {
    name: 'multi-page',
    configResolved(c) { cfg = c },
    // npm run dev: serve each page from the template
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        try {
          const [url, query] = req.url.split('?'), at = decodeURIComponent(url).slice(1)
          const p = pages.find((x) => x.path === at)
          if (!p) {
            if (pages.some((x) => x.path === at + '/')) { res.statusCode = 302; res.setHeader('Location', `${url}/${query ? '?' + query : ''}`); return res.end() }
            return next()
          }
          const html = render(fs.readFileSync(path.join(cfg.root, 'index.html'), 'utf8'), p)
          res.setHeader('Content-Type', 'text/html'); res.end(await server.transformIndexHtml(req.url, html))
        } catch (e) { next(e) }
      })
    },
    // npm run build: write one index.html per page
    closeBundle() {
      if (cfg.command !== 'build') return
      const out = path.resolve(cfg.root, cfg.build.outDir), file = path.join(out, 'index.html')
      if (!fs.existsSync(file)) return
      const html = fs.readFileSync(file, 'utf8')
      for (const p of pages) { const dir = path.join(out, p.path); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, 'index.html'), render(html, p)) }
      // the list of pages for Google and other search engines
      fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${site}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`)
      fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}sitemap.xml\n`)
    },
  }
}

export default defineConfig({
  base: './',
  appType: 'mpa',
  plugins: [react(), multiPage()],
  build: { target: 'es2022', chunkSizeWarningLimit: 1000 },
})
