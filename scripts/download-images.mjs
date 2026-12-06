#!/usr/bin/env node
/**
 * Downloads every photo in src/data/photo-manifest.json into
 * src/assets/photos/<key>.jpg so the app serves them from its own bundle.
 *
 *   npm run images:download          # skip files that already exist
 *   npm run images:download -- --force
 *
 * All photos are Unsplash photos used under the Unsplash License
 * (https://unsplash.com/license). Credits are listed in IMAGE_CREDITS.md.
 */
import { readFile, writeFile, mkdir, access } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const manifestPath = path.join(root, 'src/data/photo-manifest.json')
const outDir = path.join(root, 'src/assets/photos')
const force = process.argv.includes('--force')
const WIDTH = 1400
const QUALITY = 78
const CONCURRENCY = 6

const { photos } = JSON.parse(await readFile(manifestPath, 'utf8'))
await mkdir(outDir, { recursive: true })

const entries = Object.entries(photos)
let done = 0
let skipped = 0
const failed = []

async function exists(file) {
  try {
    await access(file)
    return true
  } catch {
    return false
  }
}

async function download([key, meta]) {
  const file = path.join(outDir, `${key}.jpg`)
  if (!force && (await exists(file))) {
    skipped++
    return
  }
  const url = `https://images.unsplash.com/photo-${meta.unsplashId}?fm=jpg&q=${QUALITY}&w=${WIDTH}&fit=max`
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const buf = Buffer.from(await res.arrayBuffer())
      if (buf.length < 2000) throw new Error('file too small')
      await writeFile(file, buf)
      done++
      process.stdout.write(`  ✓ ${key} (${Math.round(buf.length / 1024)} KB)\n`)
      return
    } catch (err) {
      if (attempt === 3) {
        failed.push(`${key}: ${err.message}`)
        process.stdout.write(`  ✗ ${key}: ${err.message}\n`)
      } else {
        await new Promise((r) => setTimeout(r, 800 * attempt))
      }
    }
  }
}

console.log(`Downloading ${entries.length} photos to src/assets/photos …`)
const queue = [...entries]
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length) await download(queue.shift())
  }),
)

console.log(`\nDone: ${done} downloaded, ${skipped} already present, ${failed.length} failed.`)
if (failed.length) {
  console.log('Failed photos will keep loading from the Unsplash CDN:\n  ' + failed.join('\n  '))
  process.exitCode = 1
}
