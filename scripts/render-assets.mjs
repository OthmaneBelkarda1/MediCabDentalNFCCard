/**
 * Popcard — regenerates the brand images derived from the 3D scene and the config:
 *
 *   public/brand/tooth-poster.webp      (920 px, transparent — hero poster & no-WebGL fallback)
 *   public/brand/tooth-poster-640.webp  (640 px variant for phones)
 *   public/brand/og-image.jpg           (1200×630 — link preview on WhatsApp, Facebook, LinkedIn…)
 *   public/brand/apple-touch-icon.png   (180×180 — home-screen icon)
 *
 * Usage:   npm run dev            (in another terminal)
 *          npm run render:assets
 *
 * Uses your installed Google Chrome (or set CHROME_PATH). Requires Node ≥ 22.6.
 */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import business from '../src/config/business.ts'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const brand = path.join(root, 'public', 'brand')
const DEV_URL = process.env.DEV_URL ?? 'http://localhost:5173'
const CHROME =
  process.env.CHROME_PATH ??
  [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
  ].find((p) => fs.existsSync(p))

if (!CHROME) throw new Error('Chrome not found — set CHROME_PATH')
fs.mkdirSync(brand, { recursive: true })

const browser = await chromium.launch({
  executablePath: CHROME,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
})
const page = await browser.newPage({ viewport: { width: 1000, height: 1000 } })

const toWebp = (b64, size) =>
  page.evaluate(
    async ({ b64, size }) => {
      const img = new Image()
      img.src = 'data:image/png;base64,' + b64
      await img.decode()
      const c = document.createElement('canvas')
      c.width = c.height = size
      const ctx = c.getContext('2d')
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(img, 0, 0, size, size)
      return c.toDataURL('image/webp', 0.86).split(',')[1]
    },
    { b64, size },
  )

// 1. Poster — rendered by the real 3D scene (dev-only route).
console.log('› poster from', `${DEV_URL}/?render=poster`)
await page.goto(`${DEV_URL}/?render=poster`)
await page.waitForSelector('#poster[data-ready="true"]', { timeout: 120_000 })
const png = (await page.locator('#poster').screenshot({ omitBackground: true })).toString('base64')
for (const [file, size] of [['tooth-poster.webp', 920], ['tooth-poster-640.webp', 640]]) {
  fs.writeFileSync(path.join(brand, file), Buffer.from(await toWebp(png, size), 'base64'))
  console.log('  ✓', file)
}

// 2. Open Graph image.
const t = business.theme
const poster = fs.readFileSync(path.join(brand, 'tooth-poster.webp')).toString('base64')
const mark = fs.readFileSync(path.join(root, 'public', 'favicon.svg'), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const font = (w) =>
  fs.readFileSync(path.join(root, `node_modules/@fontsource/montserrat/files/montserrat-latin-${w}-normal.woff2`)).toString('base64')
const fontFaces = [700, 800]
  .map((w) => `@font-face{font-family:Montserrat;font-weight:${w};src:url(data:font/woff2;base64,${font(w)}) format('woff2')}`)
  .join('')
await page.setViewportSize({ width: 1200, height: 630 })
await page.setContent(`<html><head><style>${fontFaces}</style></head><body style="margin:0;font-family:'Segoe UI Variable Display','Segoe UI',Inter,Helvetica,sans-serif">
<div style="width:1200px;height:630px;position:relative;overflow:hidden;color:#fff;background:radial-gradient(90% 90% at 70% 10%,${t.navy} 0%,${t.navy} 35%,${t.midnight} 80%)">
  <div style="position:absolute;inset:0;opacity:.07;background-image:linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px);background-size:64px 64px"></div>
  <div style="position:absolute;right:40px;top:35px;width:560px;height:560px;border-radius:50%;background:radial-gradient(closest-side,${t.accent}59,transparent)"></div>
  ${business.hero.asset !== 'none' ? `<img src="data:image/webp;base64,${poster}" style="position:absolute;right:70px;top:35px;width:560px;height:560px"/>` : ''}
  <div style="position:absolute;left:80px;top:90px;display:flex;align-items:center;gap:14px">
    <div style="width:52px;height:52px">${mark.replace('<svg ', '<svg width="52" height="52" ')}</div>
    <div style="font-size:15px;letter-spacing:.32em;color:${t.accentLight};font-weight:600;text-transform:uppercase">${esc(business.company.eyebrow)}</div>
  </div>
  <div style="position:absolute;left:76px;top:185px;font-family:Montserrat;font-size:112px;font-weight:800;letter-spacing:-.01em;line-height:1">${esc(business.logo.wordmark.primary)}</div>
  <div style="position:absolute;left:84px;top:318px;font-family:Montserrat;font-size:34px;font-weight:700;letter-spacing:.62em;color:${t.accentLight}">${esc(business.logo.wordmark.secondary)}</div>
  <div style="position:absolute;left:82px;top:400px;width:560px;font-size:26px;color:rgba(255,255,255,.72)">${esc(business.company.slogan)}</div>
  <div style="position:absolute;left:82px;bottom:70px;font-size:20px;color:rgba(255,255,255,.55)">${esc(`${business.profile.firstName} ${business.profile.lastName} · ${business.profile.role}`)}</div>
</div></body></html>`)
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: path.join(brand, 'og-image.jpg'), type: 'jpeg', quality: 86 })
console.log('  ✓ og-image.jpg')

// 3. Apple touch icon (square, iOS applies its own rounding).
await page.setViewportSize({ width: 180, height: 180 })
await page.setContent(`<html><body style="margin:0">${mark.replace('<svg ', '<svg width="180" height="180" ').replace(/rx="\d+"/, 'rx="0"')}</body></html>`)
await page.screenshot({ path: path.join(brand, 'apple-touch-icon.png') })
console.log('  ✓ apple-touch-icon.png')

await browser.close()
