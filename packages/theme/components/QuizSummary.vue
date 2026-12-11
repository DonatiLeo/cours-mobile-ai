<script setup lang="ts">
import { computed } from 'vue'
import { useQuizStore } from '../composables/quizStore'

const props = defineProps<{
  quizId: string
  totalQuestions: number
  questionsMetaJson: string
}>()

interface QuestionMeta {
  index: number
  id: string
  category: string
  slidePage: number
}

const metaList = computed<QuestionMeta[]>(() => JSON.parse(props.questionsMetaJson))

const { state, resetQuiz, answeredCount, totalScore, markOutOf20 } = useQuizStore(
  props.quizId,
  props.totalQuestions,
)

const percentage = computed(() => Math.round((totalScore.value / props.totalQuestions) * 100))

const mention = computed(() => {
  const m = markOutOf20.value
  if (answeredCount.value === 0) return 'Aucune réponse enregistrée pour le moment.'
  if (m >= 16) return 'Excellent ! Maîtrise très solide du chapitre.'
  if (m >= 14) return 'Très bien ! Bonne compréhension globale.'
  if (m >= 12) return 'Assez bien. Quelques notions à revoir.'
  if (m >= 10) return 'Passable. Relisez les points manqués.'
  return 'À retravailler : reprenez les diapositives du cours.'
})

const categoryStats = computed(() => {
  const map = new Map<string, { score: number; total: number }>()
  for (const q of metaList.value) {
    if (!map.has(q.category)) map.set(q.category, { score: 0, total: 0 })
    const entry = map.get(q.category)!
    entry.total += 1
    const res = state.results[q.index]
    if (res?.answered) entry.score += res.score
  }
  return Array.from(map.entries()).map(([name, val]) => ({
    name,
    score: Math.round(val.score * 100) / 100,
    total: val.total,
  }))
})

function pillClass(qIndex: number) {
  const res = state.results[qIndex]
  if (!res?.answered) return 'unanswered'
  if (res.score === 1) return 'ok'
  if (res.score > 0) return 'partial'
  return 'ko'
}
</script>

<template>
  <div class="quiz-summary">
    <div class="summary-header">
      <div class="summary-grade-box">
        <div class="summary-grade-label">Note finale</div>
        <div class="summary-grade-value">{{ markOutOf20 }} <span>/ 20</span></div>
        <div class="summary-grade-sub">
          {{ Math.round(totalScore * 100) / 100 }} / {{ totalQuestions }} pts ({{ percentage }}%)
          · {{ answeredCount }}/{{ totalQuestions }} répondues
        </div>
      </div>
      <div class="summary-mention">
        <p class="mention-text">{{ mention }}</p>
        <div class="summary-actions">
          <button type="button" class="quiz-btn primary" @click="$slidev.nav.go(2)">
            Revoir depuis Q1
          </button>
          <button type="button" class="quiz-btn danger" @click="resetQuiz()">
            Recommencer le QCM
          </button>
        </div>
      </div>
    </div>

    <div class="summary-cats">
      <div v-for="cat in categoryStats" :key="cat.name" class="summary-cat-card">
        <span class="cat-name">{{ cat.name }}</span>
        <strong class="cat-score">{{ cat.score }} / {{ cat.total }}</strong>
      </div>
    </div>

    <div class="summary-grid-label">Accès direct par question :</div>
    <div class="summary-grid">
      <button
        v-for="q in metaList"
        :key="q.index"
        type="button"
        class="summary-pill"
        :class="pillClass(q.index)"
        :title="`Q${q.index} — ${q.category}`"
        @click="$slidev.nav.go(q.slidePage)"
      >
        Q{{ q.index }}
      </button>
    </div>
  </div>
</template>
