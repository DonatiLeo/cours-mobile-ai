<script setup lang="ts">
import { computed } from 'vue'
import { configs, useNav } from '@slidev/client'

const { currentPage, tocTree, goFirst } = useNav()

function goToFirstSlide(event: MouseEvent) {
  (event.currentTarget as HTMLElement | null)?.blur()
  goFirst()
}

const courseChapter = computed(() => {
  const raw = configs.title || ''
  const parts = raw.split('—')
  return (parts.length > 1 ? parts.slice(1).join('—') : raw).trim()
})

const currentChapter = computed(() => {
  const chapters = tocTree.value
  const active = chapters.find(item => item.active || item.activeParent)
  if (active?.title)
    return active.title

  // Fallback for slides without a frontmatter title: last level-1 chapter <= currentPage
  let lastTitle = ''
  for (const item of chapters) {
    if (item.no <= currentPage.value && item.title)
      lastTitle = item.title
  }
  return lastTitle
})
</script>

<template>
  <div class="ppt-master-bg" aria-hidden="true">
    <!-- Exact curved corner waves extracted from slideMaster2.xml in MobileAI-4.pptx -->
    <svg
      class="ppt-master-svg"
      viewBox="0 0 1440 810"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform="translate(0,-0.75)">
        <path
          d="M0,0 L520.69,0 L501.64,3.42 C228.27,57.12 25.1,211.45 0.78,397.81 L0,405.75 Z"
          class="ppt-wave"
        />
      </g>
      <g transform="translate(918.66,405) rotate(180,260.35,202.78)">
        <path
          d="M0,0 L520.69,0 L501.64,3.41 C228.27,57.09 25.1,211.35 0.78,397.63 L0,405.56 Z"
          class="ppt-wave"
        />
      </g>
    </svg>

    <!-- Master Logo Top-Left: DS4H / Université Côte d'Azur -->
    <a href="../" class="ppt-portal-link" title="Retour au portail du cours" style="pointer-events: auto;">
      <img src="./assets/logo-uca-ds4h.png"
      alt="Université Côte d'Azur - DS4H"
      class="ppt-logo-tl"
    />
    </a>

    <!-- Author Name + Course Chapter - Level-1 Section Bottom-Left (slides 2+) -->
    <div v-if="currentPage > 1" class="ppt-author-sw">
      <span>Leombattista Donati</span>
      <template v-if="courseChapter || currentChapter">
        <span class="ppt-chapter-sep" aria-hidden="true">·</span>
        <span class="ppt-chapter-name">
          <template v-if="courseChapter">{{ courseChapter }}</template>
          <span v-if="courseChapter && currentChapter" class="ppt-chapter-caret" aria-hidden="true">&#9656;</span>
          <template v-if="currentChapter">{{ currentChapter }}</template>
        </span>
      </template>
    </div>

    <!-- Slide Number (slides 2+) -->
    <div v-if="$slidev.nav.currentPage > 1" class="ppt-slide-num">
      {{ $slidev.nav.currentPage }}
    </div>

    <!-- Master Logo Bottom-Right: MIAGE Nice -->
    <img
      src="./assets/logo-miage-nice.jpg"
      alt="MIAGE Nice"
      class="ppt-logo-br"
    />
  </div>

  <!-- Go to First Slide Button Bottom-Left (slides 2+, outside .ppt-master-bg so it sits above .slidev-layout) -->
  <button
    v-if="currentPage > 1"
    type="button"
    class="ppt-home-btn"
    title="Première slide (Home / 0)"
    aria-label="Aller à la première slide"
    @click.stop="goToFirstSlide"
  >
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
    </svg>
  </button>
</template>
