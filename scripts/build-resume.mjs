#!/usr/bin/env node
// Renders resume/resume.html to public/resume.pdf with headless Chromium.
//
// Playwright Core does not download a browser, so point it at an installed
// Chrome/Chromium (CHROME_PATH) or let it auto-detect common locations.
import { existsSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve } from 'node:path'
import { chromium } from 'playwright-core'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const source = resolve(root, 'resume/resume.html')
const output = resolve(root, 'public/resume.pdf')

const candidates = [
  process.env.CHROME_PATH,
  '/home/developer/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean)

const executablePath = candidates.find((candidate) => existsSync(candidate))
if (!executablePath) {
  console.error('No Chrome/Chromium found. Set CHROME_PATH to a browser binary and retry.')
  process.exit(1)
}

const browser = await chromium.launch({ executablePath, args: ['--no-sandbox'] })
try {
  const page = await browser.newPage()
  await page.goto(pathToFileURL(source).href, { waitUntil: 'networkidle' })
  await page.emulateMedia({ media: 'print' })
  await page.pdf({
    path: output,
    format: 'A4',
    printBackground: true,
    margin: { top: '0', right: '0', bottom: '0', left: '0' },
  })
  console.log(`Wrote public/resume.pdf from resume/resume.html`)
} finally {
  await browser.close()
}
