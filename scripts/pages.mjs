// Copies the preview build into docs/ for GitHub Pages, which serves the site
// from a subfolder. Root-based paths are made relative so they still resolve.
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const edit = (file, change) => writeFileSync(file, change(readFileSync(file, 'utf8')))

rmSync('docs', { recursive: true, force: true })
cpSync('dist-preview', 'docs', { recursive: true })
rmSync('docs/robots.txt') // only works at the root of a domain

for (const page of ['index.html', 'privacy.html']) {
  edit(`docs/${page}`, (html) =>
    html
      .replaceAll('href="/#', 'href="index.html#')
      .replaceAll('href="/"', 'href="index.html"')
      .replace(/(href|src|content)="\/(?=assets|images|favicon|privacy)/g, '$1="')
      .replaceAll('/images/', 'images/'),
  )
}
for (const file of readdirSync('docs/assets').filter((f) => f.endsWith('.css'))) {
  edit(`docs/assets/${file}`, (css) => css.replaceAll('url(/assets/', 'url('))
}
writeFileSync('docs/.nojekyll', '')
