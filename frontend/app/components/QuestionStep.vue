<template>
  <section
    class="@container relative text-pg-panel"
    :aria-labelledby="`question-${question.id}`"
  >
    <div ref="stepContent" class="overflow-hidden">
      <div>
        <p class="mb-2 text-xs font-black uppercase text-pg-yellow-dark">
          Question {{ currentIndex + 1 }} of {{ totalQuestions }}
        </p>
        <h2
          :id="`question-${question.id}`"
          :key="`copy-${question.id}`"
          class="animate-question-copy font-heading m-0 max-w-3xl text-4xl leading-none text-pg-panel @md:text-5xl @3xl:text-6xl"
          :class="{ 'casino-finder__title-transition': enableSharedTransitions }"
        >
          {{ question.title }}
        </h2>
      </div>

      <div
        :key="`answers-${question.id}`"
        class="@container/answers mt-8 grid grid-cols-1 gap-4 animate-question-answers"
        :class="answerGridClass"
        role="group"
        :aria-labelledby="`question-${question.id}`"
      >
        <QuestionOptionCard
          v-for="(option, index) in question.options"
          :key="option.id"
          :option="option"
          :option-index="index"
          :selected="option.id === selectedOptionId"
          :animate-selection="option.id === animatedOptionId"
          @select="$emit('select', $event)"
          @selection-animation-end="$emit('selection-animation-end', question.id, $event)"
        />
      </div>

    </div>

    <RegularFadeTransition>
      <p
        v-if="showValidation"
        class="absolute left-0 top-full mt-3 text-sm font-black text-pg-yellow @max-sm:text-xs"
        role="alert"
      >
        Select an answer before moving to the next step.
      </p>
    </RegularFadeTransition>
  </section>
</template>

<script setup>
const props = defineProps({
  question: {
    type: Object,
    required: true,
  },
  selectedOptionId: {
    type: String,
    default: '',
  },
  currentIndex: {
    type: Number,
    required: true,
  },
  totalQuestions: {
    type: Number,
    required: true,
  },
  showValidation: {
    type: Boolean,
    default: false,
  },
  animatedOptionId: {
    type: String,
    default: '',
  },
  enableSharedTransitions: {
    type: Boolean,
    default: true,
  },
})

defineEmits(['select', 'selection-animation-end'])

const stepContent = ref(null)
let previousQuestionId = props.question.id
let previousStepHeight = 0
let heightAnimation = null

function prefersReducedMotion() {
  return typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

const answerGridClass = computed(() => {
  const optionCount = props.question.options.length

  if (optionCount === 2) {
    return '@2xl:grid-cols-2'
  }

  if (optionCount === 3) {
    return '@2xl:grid-cols-3'
  }

  if (optionCount >= 4) {
    return '@2xl:grid-cols-4'
  }

  return ''
})

onBeforeUpdate(() => {
  if (props.question.id === previousQuestionId) {
    return
  }

  previousStepHeight = stepContent.value?.offsetHeight || 0
})

onUpdated(() => {
  if (props.question.id === previousQuestionId) {
    return
  }

  const nextStepHeight = stepContent.value?.offsetHeight || 0
  const shouldAnimateHeight = (
    previousStepHeight > 0
    && nextStepHeight > 0
    && Math.abs(previousStepHeight - nextStepHeight) > 1
    && !prefersReducedMotion()
    && typeof stepContent.value?.animate === 'function'
  )

  previousQuestionId = props.question.id

  if (!shouldAnimateHeight) {
    return
  }

  heightAnimation?.cancel()
  heightAnimation = stepContent.value.animate(
    [
      { height: `${previousStepHeight}px` },
      { height: `${nextStepHeight}px` },
    ],
    {
      duration: 520,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    },
  )

  heightAnimation.addEventListener('finish', () => {
    heightAnimation = null
  }, { once: true })
})
</script>
