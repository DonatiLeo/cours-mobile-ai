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

    <!-- Author Name Bottom-Left (slides 2+) -->
    <div v-if="$slidev.nav.currentPage > 1" class="ppt-author-sw">
      Leombattista Donati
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
</template>
