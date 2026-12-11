import { reactive, computed } from 'vue'

export interface QuestionResult {
  answered: boolean
  score: number
  maxScore: number
  category: string
  id: string
  slidePage: number
  selected: unknown
}

export interface QuizState {
  results: Record<number, QuestionResult>
}

const stores = new Map<string, QuizState>()

function storageKey(quizId: string) {
  return `mobileai_quiz_${quizId}_v1`
}

export function useQuizStore(quizId: string, totalQuestions: number) {
  if (!stores.has(quizId)) {
    let initial: Record<number, QuestionResult> = {}
    if (typeof window !== 'undefined') {
      try {
        const raw = window.localStorage.getItem(storageKey(quizId))
        if (raw) initial = JSON.parse(raw)
      } catch {
        // ignore storage errors
      }
    }
    stores.set(quizId, reactive<QuizState>({ results: initial }))
  }

  const state = stores.get(quizId)!

  function persist() {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(storageKey(quizId), JSON.stringify(state.results))
      } catch {
        // ignore
      }
    }
  }

  function recordAnswer(
    questionIndex: number,
    payload: Omit<QuestionResult, 'answered'>,
  ) {
    state.results[questionIndex] = {
      answered: true,
      ...payload,
    }
    persist()
  }

  function resetQuiz() {
    for (const key of Object.keys(state.results)) {
      delete state.results[Number(key)]
    }
    persist()
  }

  const answeredCount = computed(
    () => Object.values(state.results).filter((r) => r.answered).length,
  )

  const totalScore = computed(() =>
    Object.values(state.results).reduce((acc, r) => acc + (r.answered ? r.score : 0), 0),
  )

  const markOutOf20 = computed(() => {
    const raw = (totalScore.value / totalQuestions) * 20
    return Math.round(raw * 10) / 10
  })

  return {
    state,
    recordAnswer,
    resetQuiz,
    answeredCount,
    totalScore,
    markOutOf20,
    totalQuestions,
  }
}
