<template>
  <section class="grid gap-5" aria-label="Casino finder">
    <header
      v-if="viewState === 'intro'"
      class="casino-finder__hero @container relative isolate min-h-96 overflow-hidden rounded-pg text-pg-panel"
      >
      <img
        class="casino-finder__logo-transition absolute right-6 top-6 z-30 h-auto w-28 md:right-9 md:top-9 md:w-32"
        src="/images/promoguy/promoguy-logo.svg"
        alt="PromoGuy"
      >
      <div class="relative z-20 w-full py-9 pl-8 pr-0 md:w-1/2 lg:py-16 lg:pl-24 max-md:px-6 max-md:pb-64 max-md:pt-40">
        <h1 class="casino-finder__title-transition font-heading m-0 text-5xl uppercase leading-none text-pg-panel @md:text-6xl @lg:text-7xl">
          Find the right online casino bonus
        </h1>
        <p class="mt-4 max-w-sm text-lg leading-relaxed text-pg-panel max-md:max-w-xs max-md:text-base">
          Answer a few quick questions and compare the casino bonuses that best match your preferences.
        </p>
        <BaseButton
          class="mt-8 max-w-44"
          @click="startFinder"
        >
          Start finder
        </BaseButton>
      </div>
      <img
        class="absolute -bottom-px right-9 z-10 h-auto max-h-full w-5/12 max-w-xl object-contain object-bottom lg:right-36 max-md:-right-8 max-md:h-72 max-md:w-auto max-md:max-w-md max-md:opacity-95"
        src="/images/promoguy/hero-football-players.png"
        alt=""
        aria-hidden="true"
      >
    </header>

    <Questionnaire
      v-if="viewState === 'questions'"
      :questions="questions"
      :current-index="currentQuestionIndex"
      :answers="answers"
      :show-validation="showValidation"
      :pending-animated-answer="pendingAnimatedAnswer"
      :enable-shared-transitions="!isResultsModalOpen"
      @select="selectAnswer"
      @selection-animation-end="completeSelectionAnimation"
      @back="goBack"
      @next="goNext"
      @step-click="goToStep"
    />

    <BaseModal
      :open="isResultsModalOpen"
      aria-label="Casino finder results"
      close-on-backdrop
      panel-class="casino-finder__results-modal"
      @close="isResultsModalOpen = false"
    >
      <div class="casino-finder__results-modal-body">
        <img
          class="casino-finder__results-modal-dots"
          src="/images/promoguy/dots-background.svg"
          alt=""
          aria-hidden="true"
        >
        <SearchResults
          class="casino-finder__results"
          :best-match="recommendationResult.bestMatch"
          :alternatives="recommendationResult.alternatives"
          :total-answers="selectedAnswerIds.length"
          enable-shared-transitions
          @restart="restart"
        />
      </div>
    </BaseModal>
  </section>
</template>

<script setup>
import { getRecommendationResult, getSelectedAnswerIds } from '../utils/recommendations.js'

const props = defineProps({
  questions: {
    type: Array,
    required: true,
  },
  casinos: {
    type: Array,
    required: true,
  },
})

const currentQuestionIndex = ref(0)
const answers = reactive({})
const showValidation = ref(false)
const viewState = ref('intro')
const pendingAnimatedAnswer = ref(null)
const isResultsModalOpen = ref(false)

const currentQuestion = computed(() => props.questions[currentQuestionIndex.value])
const selectedAnswerIds = computed(() => getSelectedAnswerIds(answers))
const recommendationResult = computed(() => getRecommendationResult(props.casinos, selectedAnswerIds.value))

function startFinder() {
  runSharedViewTransition(() => {
    viewState.value = 'questions'
  })
}

function selectAnswer(questionId, optionId) {
  answers[questionId] = optionId
  pendingAnimatedAnswer.value = { questionId, optionId }
  showValidation.value = false
}

function goBack() {
  if (currentQuestionIndex.value > 0) {
    pendingAnimatedAnswer.value = null
    currentQuestionIndex.value -= 1
    showValidation.value = false
  }
}

function canNavigateToStep(index) {
  return index >= 0
    && index < props.questions.length
    && props.questions.slice(0, index).every(question => answers[question.id])
}

function goToStep(index) {
  if (!canNavigateToStep(index)) {
    return
  }

  pendingAnimatedAnswer.value = null
  currentQuestionIndex.value = index
  showValidation.value = false
}

function goNext() {
  pendingAnimatedAnswer.value = null

  if (!answers[currentQuestion.value.id]) {
    showValidation.value = true
    return
  }

  if (currentQuestionIndex.value < props.questions.length - 1) {
    currentQuestionIndex.value += 1
    showValidation.value = false
    return
  }

  openResultsModal()
}

function openResultsModal() {
  runSharedViewTransition(() => {
    isResultsModalOpen.value = true
  })
}

function completeSelectionAnimation(questionId, optionId) {
  if (
    pendingAnimatedAnswer.value?.questionId !== questionId
    || pendingAnimatedAnswer.value.optionId !== optionId
    || currentQuestion.value.id !== questionId
  ) {
    return
  }

  goNext()
}

function restart() {
  Object.keys(answers).forEach((questionId) => {
    delete answers[questionId]
  })
  currentQuestionIndex.value = 0
  showValidation.value = false
  pendingAnimatedAnswer.value = null
  isResultsModalOpen.value = false
  viewState.value = 'intro'
}

function runSharedViewTransition(updateView) {
  if (typeof document !== 'undefined' && typeof document.startViewTransition === 'function') {
    document.startViewTransition(async () => {
      updateView()
      await nextTick()
    })
    return
  }

  updateView()
}
</script>
