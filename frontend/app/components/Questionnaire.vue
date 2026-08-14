<template>
  <PromoGuyHeroShell
    class="border border-pg-panel/15 shadow-panel"
    aria-label="Casino finder questionnaire"
    :show-logo="false"
    :show-players="false"
  >
    <template #aside>
      <div class="relative z-10 grid min-h-96 @4xl:grid-cols-4">
        <aside class="grid gap-5 border-b border-pg-panel/15 bg-pg-ink/30 p-5 text-pg-panel @4xl:border-b-0 @4xl:border-r @4xl:p-8">
          <div>
            <img
              class="mx-auto h-auto w-24 @4xl:mx-0"
              :class="{ 'casino-finder__logo-transition': enableSharedTransitions }"
              src="/images/promoguy/promoguy-logo.svg"
              alt="PromoGuy"
            >
            <div class="relative mt-5 @4xl:mt-8">
              <span
                class="absolute left-5 right-5 top-4 h-px bg-pg-panel/20 @4xl:hidden"
                aria-hidden="true"
              />
              <ol
                class="relative grid grid-cols-4 gap-2 p-0 @4xl:grid-cols-1 @4xl:gap-5"
                aria-label="Casino finder progress"
              >
                <li
                  v-for="(question, index) in questions"
                  :key="question.id"
                  class="relative z-10 min-w-0"
                >
                  <button
                    class="flex w-full flex-col items-center gap-2 border-0 bg-transparent p-0 text-center text-xs font-black transition @4xl:flex-row @4xl:gap-3 @4xl:text-left @4xl:text-sm"
                    :class="getStepButtonClass(index)"
                    :disabled="!isStepReachable(index)"
                    :aria-current="isStepCurrent(index) ? 'step' : undefined"
                    type="button"
                    @click="emit('step-click', index)"
                  >
                    <span
                      class="grid size-9 shrink-0 place-items-center rounded-full transition @4xl:size-10"
                      :class="getStepMarkerClass(index)"
                    >
                      {{ index + 1 }}
                    </span>
                    <span class="min-w-0 leading-tight">{{ getStepLabel(question, index) }}</span>
                  </button>
                </li>
              </ol>
            </div>
          </div>
          <p class="m-0 text-center text-sm leading-normal text-pg-panel @4xl:self-end @4xl:text-left @4xl:text-base">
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
    </template>
  </PromoGuyHeroShell>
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

  return 'bg-pg-step-disabled text-pg-ink/70 @4xl:bg-pg-panel/45'
}

function getStepLabel(question, index) {
  const fallbackLabels = ['Experience', 'Priority', 'Game', 'Device']

  return fallbackLabels[index] || question.title.split(' ').slice(0, 2).join(' ')
}
</script>
