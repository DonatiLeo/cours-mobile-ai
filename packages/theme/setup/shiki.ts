import { defineShikiSetup } from '@slidev/types'

export default defineShikiSetup(() => {
  return {
    themes: {
      light: 'light-plus',
      dark: 'dark-plus',
    },
    langs: [
      'kotlin',
      'swift',
      'python',
      'json',
      'yaml',
      'toml',
      'xml',
      'properties',
      'bash',
      'text',
    ],
  }
})
