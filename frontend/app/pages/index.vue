<script setup lang="ts">
const {
  phase,
  error,
  currentQuestion,
  selectedOptionId,
  progress,
  canGoBack,
  canNext,
  validationMessage,
  rankedCasinos,
  questions,
  stepIndex,
  selectOption,
  next,
  back,
  restart,
  retry,
} = useAssessmentQuiz()

const isLastStep = computed(() => {
  return questions.value.length > 0 && stepIndex.value >= questions.value.length - 1
})

const errorMessage = computed(() => {
  if (!error.value) {
    return ''
  }

  const fetchError = error.value as { data?: { message?: string }, message?: string }

  return fetchError.data?.message
    || fetchError.message
    || 'We could not load the assessment data.'
})
</script>

<template>
  <main class="page page--finder" aria-labelledby="finder-heading">
    <div class="page-content page-content--finder">
      <StatePanel
        v-if="phase === 'loading'"
        variant="loading"
      />

      <StatePanel
        v-else-if="phase === 'error'"
        variant="error"
        :message="errorMessage"
        @retry="retry"
      />

      <StatePanel
        v-else-if="phase === 'empty'"
        variant="empty"
        @retry="retry"
      />

      <AssessmentWizard
        v-else-if="phase === 'quiz' && currentQuestion"
        :current-question="currentQuestion"
        :selected-option-id="selectedOptionId"
        :progress="progress"
        :can-go-back="canGoBack"
        :can-next="canNext"
        :validation-message="validationMessage"
        :is-last-step="isLastStep"
        @select="selectOption"
        @back="back"
        @next="next"
      />

      <RecommendationResults
        v-else-if="phase === 'results'"
        :casinos="rankedCasinos"
        @restart="restart"
      />
    </div>
  </main>
</template>
