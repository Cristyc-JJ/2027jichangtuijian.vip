import fs from 'node:fs'
import path from 'node:path'

const SITE_URL = 'https://2027jichangtuijian.vip'
const DIST_DIR = path.resolve('docs/.vitepress/dist')
const TODAY = '2026-12-21'

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'assets' || entry.name === 'pagefind' || entry.name === 'logos' || entry.name === 'images') continue
      walkHtml(full, out)
    } else if (entry.name.endsWith('.html') && entry.name !== '404.html') {
      out.push(full)
    }
  }
  return out
}

function fileToUrl(file) {
  let rel = path.relative(DIST_DIR, file).replace(/\\/g, '/')
  if (rel === 'index.html') return `${SITE_URL}/`
  if (rel.endsWith('/index.html')) return `${SITE_URL}/${rel.slice(0, -'index.html'.length)}`
  return `${SITE_URL}/${rel}`
}

function extractTag(html, regex) {
  const m = html.match(regex)
  return m ? m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : ''
}

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('DIST_DIR not found:', DIST_DIR)
  process.exit(1)
}

const files = walkHtml(DIST_DIR).sort()
const pages = files.map((file) => {
  const html = fs.readFileSync(file, 'utf8')
  const url = fileToUrl(file)
  const title = extractTag(html, /<title>([\s\S]*?)<\/title>/i)
  const desc = extractTag(html, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i)
  const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/')
  let priority = '0.7'
  if (rel === 'index.html') priority = '1.0'
  else if (rel.startsWith('ranking/') || rel.startsWith('brands/edgenova')) priority = '0.9'
  else if (rel.startsWith('brands/') || rel.startsWith('pricing/') || rel.startsWith('annual/')) priority = '0.8'
  return { url, title, desc, priority }
})

// 1. sitemap.xml
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url>
    <loc>${escapeXml(p.url)}</loc>
    <lastmod>${TODAY}</lastmod>
    <priority>${p.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`
fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8')

// 2. robots.txt
const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`
fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8')

// 3. rss.xml
const rssItems = pages.slice(0, 30)
const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>2027机场推荐 - 2027年度机场推荐排行榜与评测研究中心</title>
    <link>${SITE_URL}/</link>
    <description>2027机场推荐排行榜、12家品牌档案、套餐价格数据库与客户端/AI使用指南。</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date('2026-12-21T10:00:00+08:00').toUTCString()}</lastBuildDate>
${rssItems
  .map(
    (p) => `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${escapeXml(p.url)}</link>
      <guid>${escapeXml(p.url)}</guid>
      <description>${escapeXml(p.desc || p.title)}</description>
      <pubDate>${new Date('2026-12-21T10:00:00+08:00').toUTCString()}</pubDate>
    </item>`
  )
  .join('\n')}
  </channel>
</rss>
`
fs.writeFileSync(path.join(DIST_DIR, 'rss.xml'), rssXml, 'utf8')

// 4. Apache .htaccess (static deployment ready)
const htaccess = `# 2027jichangtuijian.vip Apache Static Deployment Config
Options -Indexes
AddDefaultCharset UTF-8
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
  RewriteEngine On
  # Force HTTPS in production (uncomment when SSL active)
  # RewriteCond %{HTTPS} !=on
  # RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

  # Allow extensionless access to .html files (e.g. /brands/edgenova -> /brands/edgenova.html)
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME}.html -f
  RewriteRule ^(.*)$ $1.html [L]
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml application/xml
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/webp "access plus 6 months"
  ExpiresByType image/png "access plus 6 months"
  ExpiresByType image/jpeg "access plus 6 months"
  ExpiresByType image/svg+xml "access plus 6 months"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
`
fs.writeFileSync(path.join(DIST_DIR, '.htaccess'), htaccess, 'utf8')

console.log(`SEO assets generated: ${pages.length} URLs in sitemap.xml, robots.txt, rss.xml, .htaccess`)
