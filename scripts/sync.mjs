import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const monorepoRoot = path.resolve(rootDir, '..')

const chapters = [
  { id: 'CM0', src: process.env.CM0_SRC || path.join(monorepoRoot, 'CM0') },
  { id: 'CM1', src: process.env.CM1_SRC || path.join(monorepoRoot, 'CM1') },
  { id: 'CM2', src: process.env.CM2_SRC || path.join(monorepoRoot, 'CM2') },
  { id: 'CM3', src: process.env.CM3_SRC || path.join(monorepoRoot, 'CM3') },
  { id: 'CM4', src: process.env.CM4_SRC || path.join(monorepoRoot, 'CM4') },
  { id: 'QCM1', src: process.env.QCM1_SRC || path.join(monorepoRoot, 'QCM1') },
  { id: 'QCM2', src: process.env.QCM2_SRC || path.join(monorepoRoot, 'QCM2') },
  { id: 'QCM3', src: process.env.QCM3_SRC || path.join(monorepoRoot, 'QCM3') },
]

const ALLOWED_ITEMS = [
  'assets',
  'package.json',
  'slidev.config.ts',
  'vite.config.ts',
  'slides.md',
]

/**
 * Strips Slidev Markdown speaker notes (<!-- ... --> blocks at the end of slides)
 * so speaker notes are never published in the public repository or GitHub Pages site.
 */
function stripSpeakerNotes(markdown) {
  return markdown.replace(/\n+<!--[\s\S]*?-->\s*(?=\n---|\s*$)/g, '\n')
}

/**
 * Adds a discrete "Retour au portail du cours" link on the top-left UCA/DS4H logo.
 */
function enhanceGlobalBottom(vueContent) {
  if (vueContent.includes('ppt-portal-link')) return vueContent
  return vueContent
    .replace(
      /<img\s+src="\.\/assets\/logo-uca-ds4h\.png"([\s\S]*?)\/>/,
      `<a href="../" class="ppt-portal-link" title="Retour au portail du cours" style="pointer-events: auto;">\n      <img src="./assets/logo-uca-ds4h.png"$1/>\n    </a>`,
    )
}

// 1. Sync shared Slidev theme
const themeSrc = process.env.THEME_SRC || path.join(monorepoRoot, 'packages', 'theme')
if (!fs.existsSync(themeSrc)) {
  throw new Error(`Thème partagé introuvable : ${themeSrc}`)
}
const themeDest = path.join(rootDir, 'packages', 'theme')
fs.rmSync(themeDest, { recursive: true, force: true })
fs.cpSync(themeSrc, themeDest, { recursive: true })
const gbPath = path.join(themeDest, 'global-bottom.vue')
if (fs.existsSync(gbPath)) {
  fs.writeFileSync(gbPath, enhanceGlobalBottom(fs.readFileSync(gbPath, 'utf8')), 'utf8')
}
console.log(`✓ Thème partagé synchronisé depuis ${themeSrc}`)

// 2. Sync each deck without speaker notes
for (const { id, src } of chapters) {
  if (!fs.existsSync(src)) {
    throw new Error(`Dossier source introuvable pour ${id} : ${src}`)
  }

  const dest = path.join(rootDir, id)
  fs.rmSync(dest, { recursive: true, force: true })
  fs.mkdirSync(dest, { recursive: true })

  for (const item of ALLOWED_ITEMS) {
    const srcItem = path.join(src, item)
    if (!fs.existsSync(srcItem)) continue
    const destItem = path.join(dest, item)

    if (item === 'slides.md') {
      const raw = fs.readFileSync(srcItem, 'utf8')
      fs.writeFileSync(destItem, stripSpeakerNotes(raw), 'utf8')
    } else {
      fs.cpSync(srcItem, destItem, { recursive: true })
    }
  }

  console.log(`✓ ${id} synchronisé depuis ${src} (notes présentateur retirées)`)
}

// 3. Copy institutional logos to portal/
const portalDir = path.join(rootDir, 'portal')
fs.mkdirSync(portalDir, { recursive: true })
for (const logo of ['logo-uca-ds4h.png', 'logo-miage-nice.jpg']) {
  const logoSrc = path.join(themeDest, 'assets', logo)
  if (fs.existsSync(logoSrc)) {
    fs.copyFileSync(logoSrc, path.join(portalDir, logo))
  }
}
console.log('✓ Logos du portail mis à jour')
