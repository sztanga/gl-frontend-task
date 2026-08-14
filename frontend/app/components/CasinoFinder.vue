<template>
  <section class="grid gap-5" aria-label="Casino finder">
    <PromoGuyHeroShell
      v-if="viewState === 'intro'"
      as="header"
      logo-class="casino-finder__logo-transition"
    >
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
    </PromoGuyHeroShell>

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
      close-on-escape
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

<style>
.casino-finder__results-modal {
  position: relative;
  max-width: min(960px, calc(100vw - 40px));
}

.casino-finder__results-modal-body {
  position: relative;
  isolation: isolate;
  display: grid;
  justify-items: center;
  min-height: 100%;
  padding: clamp(20px, 3vw, 32px);
}

.casino-finder__results-modal-dots {
  position: absolute;
  top: 0;
  right: 0;
  z-index: -1;
  width: min(240px, 38vw);
  height: auto;
  pointer-events: none;
}

.casino-finder__results {
  width: min(100%, 960px);
  margin-inline: auto;
}
</style>
