import { defineShikiSetup } from '@slidev/types'

export default defineShikiSetup(() => {
  return {
    themes: {
      light: 'light-plus',
      dark: 'dark-plus',
    },
    langs: [
      'kotlin',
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
