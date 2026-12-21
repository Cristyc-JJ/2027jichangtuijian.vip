import fs from 'node:fs'
import path from 'node:path'

const DIST_DIR = path.resolve('docs/.vitepress/dist')
const FORBIDDEN_DOMAINS = ['fanqiangjichang.cc', 'jichangssr.vip', 'jctj.cc']
const EXPECTED_AFF_CODES = [
  'WWiIvxL9', 'Uc4Y2yl5', 'MGibKzrz', 'HOJbbjuY', '531W9eSU', 'R2ekQaIx',
  'XSJTV7XT', 'LqIwc3Nf', '1T3PsUTF', 'EfJpujr9', 'cFwn3C3v', '5L345JjO'
]

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (['assets', 'pagefind', 'logos', 'images'].includes(entry.name)) continue
      walkHtml(full, out)
    } else if (entry.name.endsWith('.html')) {
      out.push(full)
    }
  }
  return out
}

const files = walkHtml(DIST_DIR)
const titles = new Map()
const descs = new Map()
const issues = []
let jsonLdCount = 0
let canonicalCount = 0
let missingAlt = 0
let brokenLocalAssets = 0
let forbiddenHits = []
const foundAffCodes = new Set()

for (const file of files) {
  const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/')
  const html = fs.readFileSync(file, 'utf8')

  for (const d of FORBIDDEN_DOMAINS) {
    if (html.includes(d)) forbiddenHits.push(`${rel}: ${d}`)
  }
  for (const code of EXPECTED_AFF_CODES) {
    if (html.includes(code)) foundAffCodes.add(code)
  }

  if (rel === '404.html') continue

  const titleM = html.match(/<title>([\s\S]*?)<\/title>/i)
  const title = titleM ? titleM[1].trim() : ''
  if (!title) issues.push(`MISSING_TITLE: ${rel}`)
  else titles.set(title, [...(titles.get(title) || []), rel])

  const descM = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i)
  const desc = descM ? descM[1].trim() : ''
  if (!desc) issues.push(`MISSING_DESC: ${rel}`)
  else descs.set(desc, [...(descs.get(desc) || []), rel])

  if (/<link[^>]+rel=["']canonical["']/i.test(html)) canonicalCount++
  else issues.push(`MISSING_CANONICAL: ${rel}`)

  if (/<script[^>]+type=["']application\/ld\+json["']/i.test(html)) jsonLdCount++
  else issues.push(`MISSING_JSONLD: ${rel}`)

  const imgs = [...html.matchAll(/<img\s+([^>]+)>/gi)]
  for (const m of imgs) {
    const attrs = m[1]
    if (!/\balt=["'][^"']+["']/i.test(attrs)) missingAlt++
    const srcM = attrs.match(/\bsrc=["'](\/[^"']+)["']/i)
    if (srcM && !srcM[1].startsWith('/assets/')) {
      const target = path.join(DIST_DIR, srcM[1].replace(/^\//, ''))
      if (!fs.existsSync(target)) {
        brokenLocalAssets++
        issues.push(`BROKEN_IMG: ${rel} -> ${srcM[1]}`)
      }
    }
  }
}

const dupTitles = [...titles.entries()].filter(([, arr]) => arr.length > 1)
const dupDescs = [...descs.entries()].filter(([, arr]) => arr.length > 1)
const missingAffCodes = EXPECTED_AFF_CODES.filter((c) => !foundAffCodes.has(c))

const report = {
  totalHtmlPages: files.length,
  contentPages: files.filter((f) => !f.endsWith('404.html')).length,
  canonicalCount,
  jsonLdCount,
  duplicateTitles: dupTitles.length,
  duplicateDescriptions: dupDescs.length,
  missingAlt,
  brokenLocalAssets,
  forbiddenDomainHits: forbiddenHits.length,
  affCodesVerified: `${foundAffCodes.size}/12`,
  missingAffCodes,
  hasSitemap: fs.existsSync(path.join(DIST_DIR, 'sitemap.xml')),
  hasRobots: fs.existsSync(path.join(DIST_DIR, 'robots.txt')),
  hasRss: fs.existsSync(path.join(DIST_DIR, 'rss.xml')),
  hasHtaccess: fs.existsSync(path.join(DIST_DIR, '.htaccess')),
  hasPagefind: fs.existsSync(path.join(DIST_DIR, 'pagefind/pagefind.js')),
  issues: issues.slice(0, 30),
  dupTitleSamples: dupTitles.slice(0, 10),
  dupDescSamples: dupDescs.slice(0, 10),
  forbiddenHits: forbiddenHits.slice(0, 10)
}

console.log(JSON.stringify(report, null, 2))
if (dupTitles.length || forbiddenHits.length || missingAffCodes.length || brokenLocalAssets > 0) {
  process.exitCode = 1
}
