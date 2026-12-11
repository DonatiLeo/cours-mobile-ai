import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')

// Normalize BASE_PATH so it starts and ends with '/' (e.g. '/cours-mobile-ai/' or '/')
let basePath = process.env.BASE_PATH || '/'
if (!basePath.startsWith('/')) basePath = `/${basePath}`
if (!basePath.endsWith('/')) basePath = `${basePath}/`

console.log(`=== Construction du site complet (BASE_PATH="${basePath}") ===`)

fs.rmSync(distDir, { recursive: true, force: true })
fs.mkdirSync(distDir, { recursive: true })

// 1. Copy portal files to dist/
const portalDir = path.join(rootDir, 'portal')
fs.cpSync(portalDir, distDir, { recursive: true })
fs.writeFileSync(path.join(distDir, '.nojekyll'), '')

// 2. Build each chapter and QCM into dist/
const slidevBin = path.join(rootDir, 'node_modules', '.bin', 'slidev')
const chapters = ['CM0', 'CM1', 'CM2', 'CM3', 'CM4', 'QCM1', 'QCM2', 'QCM3']

for (const chapter of chapters) {
  const chapterDir = path.join(rootDir, chapter)
  const chapterOut = path.join(distDir, chapter)
  const chapterBase = `${basePath}${chapter}/`

  console.log(`\n→ Compilation de ${chapter} (base: ${chapterBase})...`)
  execFileSync(
    slidevBin,
    [
      'build',
      'slides.md',
      '--base',
      chapterBase,
      '--router-mode',
      'hash',
      '--without-notes',
      '--out',
      chapterOut,
    ],
    {
      cwd: chapterDir,
      stdio: 'inherit',
    },
  )

  // Copy unhashed images alongside hashed assets so <link rel="preload" href="./assets/..."> resolves cleanly
  const srcAssets = path.join(chapterDir, 'assets')
  const outAssets = path.join(chapterOut, 'assets')
  if (fs.existsSync(srcAssets)) {
    fs.cpSync(srcAssets, outAssets, { recursive: true, force: false })
  }
}

console.log(`\n✓ Site complet généré dans ${distDir}`)
