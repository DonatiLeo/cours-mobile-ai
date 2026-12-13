import type { NavOperations, ShortcutOptions } from '@slidev/types'
import { defineShortcutsSetup } from '@slidev/types'

export default defineShortcutsSetup((nav: NavOperations, base: ShortcutOptions[]): ShortcutOptions[] => {
  return [
    ...base,
    {
      name: 'go_first_home',
      key: 'home',
      fn: () => nav.goFirst(),
    },
    {
      name: 'go_first_zero',
      key: '0',
      fn: () => nav.goFirst(),
    },
  ]
})
