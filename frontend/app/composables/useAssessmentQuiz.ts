import { computed, ref } from 'vue'
import type { AssessmentPayload, QuizAnswers, QuizPhase } from '~/types/assessment'
import { matchCasinos } from '~/utils/matchCasinos'

export function useAssessmentQuiz() {
  const {
    data,
    pending,
    error,
    refresh,
  } = useFetch<AssessmentPayload>('/api/assessment', {
    key: 'assessment',
  })

  const stepIndex = ref(0)
  const answers = ref<QuizAnswers>({})
  const showResults = ref(false)
  const validationMessage = ref('')

  const questions = computed(() => data.value?.questions ?? [])
  const casinos = computed(() => data.value?.casinos ?? [])

  const phase = computed<QuizPhase>(() => {
    if (pending.value) {
      return 'loading'
    }

    if (error.value) {
      return 'error'
    }

    if (!data.value || questions.value.length === 0 || casinos.value.length === 0) {
      return 'empty'
    }

    if (showResults.value) {
      return 'results'
    }

    return 'quiz'
  })

  const currentQuestion = computed(() => questions.value[stepIndex.value] ?? null)

  const selectedOptionId = computed(() => {
    const question = currentQuestion.value
    if (!question) {
      return null
    }

    return answers.value[question.id] ?? null
  })

  const canGoBack = computed(() => stepIndex.value > 0 && !showResults.value)

  const canNext = computed(() => Boolean(selectedOptionId.value))

  const progress = computed(() => {
    const total = questions.value.length
    const current = Math.min(stepIndex.value + 1, Math.max(total, 1))

    return {
      current,
      total,
      ratio: total === 0 ? 0 : current / total,
    }
  })

  const rankedCasinos = computed(() => matchCasinos(casinos.value, answers.value))

  function selectOption(optionId: string) {
    const question = currentQuestion.value
    if (!question || typeof optionId !== 'string') {
      return
    }

    answers.value = {
      ...answers.value,
      [question.id]: optionId,
    }
    validationMessage.value = ''
  }

  function next() {
    if (!canNext.value) {
      validationMessage.value = 'Please choose an option to continue.'
      return
    }

    validationMessage.value = ''

    if (stepIndex.value >= questions.value.length - 1) {
      showResults.value = true
      return
    }

    stepIndex.value += 1
  }

  function back() {
    if (showResults.value) {
      showResults.value = false
      stepIndex.value = Math.max(questions.value.length - 1, 0)
      return
    }

    if (stepIndex.value > 0) {
      stepIndex.value -= 1
      validationMessage.value = ''
    }
  }

  function restart() {
    stepIndex.value = 0
    answers.value = {}
    showResults.value = false
    validationMessage.value = ''
  }

  async function retry() {
    restart()
    await refresh()
  }

  return {
    phase,
    pending,
    error,
    questions,
    casinos,
    stepIndex,
    currentQuestion,
    selectedOptionId,
    answers,
    canGoBack,
    canNext,
    progress,
    rankedCasinos,
    validationMessage,
    selectOption,
    next,
    back,
    restart,
    retry,
  }
}
