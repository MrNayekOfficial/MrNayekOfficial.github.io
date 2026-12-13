#!/usr/bin/env node
// Verifies that every link and local asset referenced by the portfolio exists.
// Required links (GitHub profiles, repositories, live sites) fail the build;
// social platforms that block bots are reported as warnings only.
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { profile, identities, projects } from '../src/data/cosmos.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const timeoutMs = 30000
const concurrency = 3

const required = new Set([profile.github, ...identities.map((i) => i.url)])
for (const project of projects) {
  required.add(project.url)
  if (project.live) required.add(project.live)
}

const optional = new Set(
  profile.socials
    .map((social) => social.href)
    .filter((href) => href.startsWith('http')),
)

const failures = []
const warnings = []

const sleep = (ms) => new Promise((done) => setTimeout(done, ms))

async function checkOnce(url) {
  const started = Date.now()
  try {
    const response = await fetch(url, {
      redirect: 'follow',
      signal: AbortSignal.timeout(timeoutMs),
      headers: { 'user-agent': 'portfolio-link-check/1.0 (+https://github.com/MrNayekOfficial)' },
    })
    await response.body?.cancel()
    return { url, status: response.status, ms: Date.now() - started }
  } catch (error) {
    return { url, status: 0, ms: Date.now() - started, error: error.message }
  }
}

// Shared runners rate-limit bursts, so check a few URLs at a time and retry once.
async function check(url) {
  let result = await checkOnce(url)
  for (let attempt = 0; attempt < 2 && result.status === 0; attempt += 1) {
    await sleep(1500)
    result = await checkOnce(url)
  }
  return result
}

async function runPool(items, worker) {
  const queue = [...items]
  const results = []
  const lanes = Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
    while (queue.length) results.push(await worker(queue.shift()))
  })
  await Promise.all(lanes)
  return results
}

console.log('Checking local assets...')
const localAssets = [
  'resume.pdf',
  'og-image.jpg',
  ...identities.map((identity) => identity.avatar),
  ...projects.map((p) => p.image).filter(Boolean),
]
for (const file of localAssets) {
  const full = resolve(root, 'public', file)
  if (existsSync(full)) {
    console.log(`  ok   public/${file}`)
  } else {
    failures.push(`missing local asset: public/${file}`)
    console.error(`  FAIL public/${file}`)
  }
}

console.log(`\nChecking ${required.size} required links...`)
const requiredResults = await runPool([...required], check)
for (const result of requiredResults) {
  const ok = result.status >= 200 && result.status < 400
  const line = `${ok ? 'ok  ' : 'FAIL'} ${result.status || result.error} ${result.url} (${result.ms}ms)`
  console.log(`  ${line}`)
  if (!ok) failures.push(line.replace('FAIL ', ''))
}

console.log(`\nChecking ${optional.size} social links (warnings only)...`)
const optionalResults = await runPool([...optional], check)
for (const result of optionalResults) {
  const ok = result.status >= 200 && result.status < 400
  console.log(`  ${ok ? 'ok  ' : 'warn'} ${result.status || result.error} ${result.url} (${result.ms}ms)`)
  if (!ok) warnings.push(`${result.status} ${result.url}`)
}

if (warnings.length) {
  console.log(`\n${warnings.length} social link warning(s); some platforms block automated requests.`)
}

if (failures.length) {
  console.error(`\n${failures.length} broken link(s)/asset(s):`)
  for (const failure of failures) console.error(`  - ${failure}`)
  process.exit(1)
}

console.log('\nAll required links and assets resolve.')
