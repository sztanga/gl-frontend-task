<template>
  <section
    class="casino-finder__hero @container relative isolate overflow-hidden rounded-pg border border-pg-panel/15 shadow-panel"
    aria-label="Casino finder questionnaire"
  >
    <div class="relative z-10 grid min-h-96 @4xl:grid-cols-4">
      <aside class="grid gap-8 border-b border-pg-panel/15 bg-pg-ink/30 p-7 text-pg-panel @4xl:border-b-0 @4xl:border-r @4xl:p-8">
        <div>
          <img
            class="h-auto w-24"
            :class="{ 'casino-finder__logo-transition': enableSharedTransitions }"
            src="/images/promoguy/promoguy-logo.svg"
            alt="PromoGuy"
          >
          <ol class="mt-8 grid list-none gap-5 p-0" aria-label="Casino finder progress">
            <li
              v-for="(question, index) in questions"
              :key="question.id"
            >
              <button
                class="flex w-full items-center gap-3 border-0 bg-transparent p-0 text-left text-sm font-black transition"
                :class="getStepButtonClass(index)"
                :disabled="!isStepReachable(index)"
                :aria-current="isStepCurrent(index) ? 'step' : undefined"
                type="button"
                @click="emit('step-click', index)"
              >
                <span
                  class="grid size-10 shrink-0 place-items-center rounded-full transition"
                  :class="getStepMarkerClass(index)"
                >
                  {{ index + 1 }}
                </span>
                <span>{{ getStepLabel(question, index) }}</span>
              </button>
            </li>
          </ol>
        </div>
        <p class="m-0 self-end text-md leading-normal text-pg-panel">
          Quick picks. Clear match. Built for PromoGuy pages.
        </p>
      </aside>

      <div class="grid content-center gap-8 p-7 @4xl:col-span-3 @4xl:p-14">
        <QuestionStep
          :question="currentQuestion"
          :selected-option-id="selectedOptionId"
          :animated-option-id="animatedOptionId"
          :current-index="currentIndex"
          :total-questions="questions.length"
          :show-validation="showValidation"
          :enable-shared-transitions="enableSharedTransitions"
          @select="emit('select', currentQuestion.id, $event)"
          @selection-animation-end="forwardSelectionAnimationEnd"
        />

        <FinderNavigation
          :show-back="currentIndex > 0"
          :next-label="isLastQuestion ? 'Find my casino' : 'Next'"
          @back="emit('back')"
          @next="emit('next')"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  questions: {
    type: Array,
    required: true,
  },
  currentIndex: {
    type: Number,
    required: true,
  },
  answers: {
    type: Object,
    required: true,
  },
  showValidation: {
    type: Boolean,
    default: false,
  },
  pendingAnimatedAnswer: {
    type: Object,
    default: null,
  },
  enableSharedTransitions: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits(['select', 'back', 'next', 'step-click', 'selection-animation-end'])

const currentQuestion = computed(() => props.questions[props.currentIndex])
const selectedOptionId = computed(() => props.answers[currentQuestion.value.id] || '')
const isLastQuestion = computed(() => props.currentIndex === props.questions.length - 1)
const animatedOptionId = computed(() => {
  if (props.pendingAnimatedAnswer?.questionId !== currentQuestion.value.id) {
    return ''
  }

  return props.pendingAnimatedAnswer.optionId
})

function forwardSelectionAnimationEnd(questionId, optionId) {
  emit('selection-animation-end', questionId, optionId)
}

function isStepCurrent(index) {
  return index === props.currentIndex
}

function isStepReachable(index) {
  return props.questions.slice(0, index).every(question => props.answers[question.id])
}

function getStepButtonClass(index) {
  if (isStepCurrent(index)) {
    return 'cursor-default text-pg-panel'
  }

  if (isStepReachable(index)) {
    return 'cursor-pointer text-pg-panel/75 hover:text-pg-panel'
  }

  return 'cursor-not-allowed text-pg-panel/45'
}

function getStepMarkerClass(index) {
  if (isStepCurrent(index)) {
    return 'bg-pg-yellow text-pg-ink'
  }

  if (isStepReachable(index)) {
    return 'bg-pg-panel text-pg-ink'
  }

  return 'bg-pg-panel/45 text-pg-ink/70'
}

function getStepLabel(question, index) {
  const fallbackLabels = ['Experience', 'Priority', 'Game', 'Device']

  return fallbackLabels[index] || question.title.split(' ').slice(0, 2).join(' ')
}
</script>
