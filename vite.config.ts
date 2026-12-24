import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { defineConfig, type Plugin } from 'vite'
import { HomePage, PrivacyPage, type Mode } from './src/App'
import { business } from './src/business'
import { renderHead } from './src/head'

/** Renders the React components to plain HTML, so visitors download no framework. */
function staticPages(mode: Mode): Plugin {
  return {
    name: 'static-pages',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const page = html.includes('<!--page:privacy-->') ? 'privacy' : 'home'
        const Page = page === 'home' ? HomePage : PrivacyPage
        const body = renderToStaticMarkup(createElement(Page, { mode }))
        return html
          .replace('<!--head-->', () => renderHead(page, mode))
          .replace(`<!--page:${page}-->`, () => body)
      },
    },
    generateBundle() {
      const live = mode === 'live'
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: live
          ? `User-agent: *\nAllow: /\n\nSitemap: ${business.siteUrl}/sitemap.xml\n`
          : 'User-agent: *\nDisallow: /\n',
      })
      if (!live) return
      const urls = ['/', '/privacy.html'].map((p) => `  <url><loc>${business.siteUrl}${p}</loc></url>`).join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
  }
}

/** Stops an unapproved or half-configured site from being built for launch. */
function assertReadyForLaunch() {
  const problems: string[] = []
  if (!business.ownerApproved) problems.push('ownerApproved is false: the owner has not approved the site')
  if (!/^https:\/\/[^/]+$/.test(business.siteUrl ?? '')) problems.push('siteUrl must look like https://example.com')
  if (business.formEndpoint && !business.formEndpoint.startsWith('https://')) problems.push('formEndpoint must use https')
  if (problems.length > 0) throw new Error(`Live build stopped (see src/business.ts):\n- ${problems.join('\n- ')}`)
}

export default defineConfig(({ mode: viteMode, command }) => {
  const mode: Mode = viteMode === 'live' ? 'live' : 'preview'
  if (mode === 'live' && command === 'build') assertReadyForLaunch()
  return {
    plugins: [staticPages(mode)],
    build: {
      outDir: mode === 'live' ? 'dist' : 'dist-preview',
      rollupOptions: { input: ['index.html', 'privacy.html'] },
    },
  }
})
