import fs from 'node:fs'
import path from 'node:path'

const HOST = '2027jichangtuijian.vip'
const KEY = 'e118eb6487c848199afa1a6c0550694b'
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`
const SITEMAP_PATH = path.resolve('docs/.vitepress/dist/sitemap.xml')

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('sitemap.xml not found. Run npm run build first.')
  process.exit(1)
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf8')
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim())

if (urlList.length === 0) {
  console.error('No URLs found in sitemap.xml')
  process.exit(1)
}

// Verify live key file is reachable before notifying IndexNow
try {
  const keyRes = await fetch(KEY_LOCATION)
  const keyText = (await keyRes.text()).trim()
  if (!keyRes.ok || keyText !== KEY) {
    console.error(`Live key check failed: HTTP ${keyRes.status} from ${KEY_LOCATION}`)
    console.error('Wait for Cloudflare Pages deployment to finish, then re-run: npm run indexnow')
    process.exit(2)
  }
  console.log(`Verified live key file: ${KEY_LOCATION} (HTTP ${keyRes.status})`)
} catch (err) {
  console.error('Could not reach live key file:', err.message)
  process.exit(2)
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload)
})

const body = await res.text().catch(() => '')
console.log(`IndexNow response: HTTP ${res.status} ${res.statusText} (${urlList.length} URLs submitted)`)
if (body) console.log(body)
if (res.status !== 200 && res.status !== 202) {
  process.exit(1)
}
