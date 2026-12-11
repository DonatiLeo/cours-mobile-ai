import { resolve } from 'node:path'
import { defineConfig } from 'vite'

const rootDir = import.meta.dirname

export const slidevMeta = {
  title: 'Développement Mobile et IA — Présentation du Cours',
  author: 'Leo Donati',
  institution: 'MIAGE Nice — Université Côte d’Azur (DS4H)',
  academicYear: '2026-2027',
  aspectRatio: '16/9',
  canvasWidth: 960,
  colorSchema: 'auto' as const,
}

export default defineConfig({
  resolve: {
    alias: {
      '@assets': resolve(rootDir, 'assets'),
    },
  },
  server: {
    fs: {
      allow: [rootDir, resolve(rootDir, '..')],
    },
  },
  slidev: {
    vue: {
      template: {
        transformAssetUrls: {
          includeAbsolute: false,
        },
      },
    },
  },
})
