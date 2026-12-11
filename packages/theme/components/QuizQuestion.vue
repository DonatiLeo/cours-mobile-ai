<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useQuizStore } from '../composables/quizStore'

interface ChoiceOption {
  text: string
  weight: number
}

interface MatchingData {
  pairs: { left: string; right: string }[]
  rightChoices: string[]
}

const props = defineProps<{
  quizId: string
  questionIndex: number
  totalQuestions: number
  slidePage: number
  id: string
  category: string
  type: 'single' | 'multiple' | 'truefalse' | 'matching'
  isHtml: boolean
  prompt: string
  optionsJson: string
  feedback: string
}>()

const { state, recordAnswer, answeredCount, markOutOf20 } = useQuizStore(
  props.quizId,
  props.totalQuestions,
)

const parsedOptions = computed(() => JSON.parse(props.optionsJson))

const existing = computed(() => state.results[props.questionIndex])

const singleSelected = ref<number | null>(
  existing.value && (props.type === 'single' || props.type === 'truefalse')
    ? (existing.value.selected as number | null)
    : null,
)

const multiSelected = ref<number[]>(
  existing.value && props.type === 'multiple'
    ? [...((existing.value.selected as number[]) || [])]
    : [],
)

const matchSelected = ref<string[]>(
  existing.value && props.type === 'matching'
    ? [...((existing.value.selected as string[]) || [])]
    : props.type === 'matching'
      ? new Array((parsedOptions.value as MatchingData).pairs.length).fill('')
      : [],
)

watch(existing, (val) => {
  if (!val) {
    singleSelected.value = null
    multiSelected.value = []
    if (props.type === 'matching') {
      matchSelected.value = new Array((parsedOptions.value as MatchingData).pairs.length).fill('')
    }
  }
})

const isSubmitted = computed(() => Boolean(existing.value?.answered))

const canSubmit = computed(() => {
  if (isSubmitted.value) return false
  if (props.type === 'single' || props.type === 'truefalse') {
    return singleSelected.value !== null
  }
  if (props.type === 'multiple') {
    return multiSelected.value.length > 0
  }
  if (props.type === 'matching') {
    return matchSelected.value.every((v) => v !== '')
  }
  return false
})

function toggleMulti(idx: number) {
  if (isSubmitted.value) return
  const pos = multiSelected.value.indexOf(idx)
  if (pos === -1) multiSelected.value.push(idx)
  else multiSelected.value.splice(pos, 1)
}

function submitAnswer() {
  if (!canSubmit.value) return
  let score = 0
  let selected: unknown = null

  if (props.type === 'single' || props.type === 'truefalse') {
    const opts = parsedOptions.value as ChoiceOption[]
    const idx = singleSelected.value!
    score = opts[idx]?.weight === 100 ? 1 : 0
    selected = idx
  } else if (props.type === 'multiple') {
    const opts = parsedOptions.value as ChoiceOption[]
    let pct = 0
    for (const idx of multiSelected.value) {
      pct += opts[idx]?.weight ?? 0
    }
    score = Math.max(0, Math.min(1, Math.round(pct) / 100))
    selected = [...multiSelected.value]
  } else if (props.type === 'matching') {
    const data = parsedOptions.value as MatchingData
    let correct = 0
    data.pairs.forEach((p, i) => {
      if (matchSelected.value[i] === p.right) correct++
    })
    score = Math.round((correct / data.pairs.length) * 100) / 100
    selected = [...matchSelected.value]
  }

  recordAnswer(props.questionIndex, {
    score,
    maxScore: 1,
    category: props.category,
    id: props.id,
    slidePage: props.slidePage,
    selected,
  })
}

function optionClass(idx: number, opt: ChoiceOption) {
  if (!isSubmitted.value) {
    if (props.type === 'multiple') {
      return multiSelected.value.includes(idx) ? 'is-selected' : ''
    }
    return singleSelected.value === idx ? 'is-selected' : ''
  }
  const chosen =
    props.type === 'multiple'
      ? multiSelected.value.includes(idx)
      : singleSelected.value === idx
  if (opt.weight > 0) return chosen ? 'is-correct' : 'is-missed-correct'
  if (chosen && opt.weight <= 0) return 'is-wrong'
  return 'is-dimmed'
}
</script>

<template>
  <div class="quiz-card">
    <div class="quiz-topbar">
      <div class="quiz-meta-left">
        <span class="quiz-cat">{{ category }}</span>
        <span class="quiz-num">Question {{ questionIndex }} / {{ totalQuestions }}</span>
        <span v-if="type === 'multiple'" class="quiz-hint">Choix multiple</span>
        <span v-else-if="type === 'matching'" class="quiz-hint">Association</span>
        <span v-else-if="type === 'truefalse'" class="quiz-hint">Vrai / Faux</span>
      </div>
      <div class="quiz-score-pill">
        Répondu : <strong>{{ answeredCount }}/{{ totalQuestions }}</strong> · Note :
        <strong>{{ markOutOf20 }} / 20</strong>
      </div>
    </div>

    <div class="quiz-prompt">
      <div v-if="isHtml" v-html="prompt" />
      <p v-else>{{ prompt }}</p>
    </div>

    <!-- Single / True-False / Multiple -->
    <div v-if="type !== 'matching'" class="quiz-options">
      <button
        v-for="(opt, idx) in (parsedOptions as ChoiceOption[])"
        :key="idx"
        type="button"
        class="quiz-option"
        :class="optionClass(idx, opt)"
        :disabled="isSubmitted"
        @click="type === 'multiple' ? toggleMulti(idx) : (singleSelected = idx)"
      >
        <span class="quiz-marker">
          <template v-if="type === 'multiple'">
            {{ multiSelected.includes(idx) ? '☑' : '☐' }}
          </template>
          <template v-else>
            {{ singleSelected === idx ? '●' : '○' }}
          </template>
        </span>
        <span v-if="isHtml" class="quiz-opt-text" v-html="opt.text" />
        <span v-else class="quiz-opt-text">{{ opt.text }}</span>
      </button>
    </div>

    <!-- Matching -->
    <div v-else class="quiz-matching">
      <div
        v-for="(pair, idx) in (parsedOptions as MatchingData).pairs"
        :key="idx"
        class="quiz-match-row"
        :class="{
          'is-correct': isSubmitted && matchSelected[idx] === pair.right,
          'is-wrong': isSubmitted && matchSelected[idx] !== pair.right,
        }"
      >
        <div class="quiz-match-left">{{ pair.left }}</div>
        <div class="quiz-match-arrow">→</div>
        <select
          v-model="matchSelected[idx]"
          class="quiz-match-select"
          :disabled="isSubmitted"
        >
          <option value="" disabled>Choisir…</option>
          <option
            v-for="choice in (parsedOptions as MatchingData).rightChoices"
            :key="choice"
            :value="choice"
          >
            {{ choice }}
          </option>
        </select>
        <div v-if="isSubmitted && matchSelected[idx] !== pair.right" class="quiz-match-fix">
          ✓ {{ pair.right }}
        </div>
      </div>
    </div>

    <div class="quiz-actions">
      <button
        v-if="!isSubmitted"
        type="button"
        class="quiz-btn primary"
        :disabled="!canSubmit"
        @click="submitAnswer"
      >
        Valider la réponse
      </button>

      <div v-else class="quiz-result-row">
        <span
          class="quiz-result-badge"
          :class="
            existing!.score === 1
              ? 'ok'
              : existing!.score > 0
                ? 'partial'
                : 'ko'
          "
        >
          {{
            existing!.score === 1
              ? 'Correct (+1 pt)'
              : existing!.score > 0
                ? `Partiel (+${existing!.score.toFixed(2)} pt)`
                : 'Incorrect (0 pt)'
          }}
        </span>

        <button
          type="button"
          class="quiz-btn secondary"
          @click="$slidev.nav.next()"
        >
          {{ questionIndex === totalQuestions ? 'Voir ma note finale →' : 'Question suivante →' }}
        </button>
      </div>
    </div>

    <div v-if="isSubmitted && feedback" class="quiz-feedback">
      <strong>Explication :</strong> {{ feedback }}
    </div>
  </div>
</template>
