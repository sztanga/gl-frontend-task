<template>
  <button
    class="relative flex min-h-18 cursor-pointer items-center gap-3.5 rounded-pg border border-pg-panel/15 bg-pg-panel/10 p-3.5 text-left text-pg-panel shadow-option transition hover:-translate-y-px hover:border-pg-yellow/70 @2xl/answers:min-h-44 @2xl/answers:flex-col @2xl/answers:items-start @2xl/answers:justify-between @2xl/answers:gap-5 @2xl/answers:p-5"
    :class="{ 'border-pg-yellow bg-pg-yellow/15 shadow-option-selected': selected }"
    type="button"
    :aria-pressed="selected"
    @click="$emit('select', option.id)"
  >
    <span class="grid size-10 shrink-0 place-items-center rounded-pg bg-pg-yellow text-xl font-black text-pg-ink @2xl/answers:size-12 @2xl/answers:text-2xl" aria-hidden="true">
      {{ optionIndex + 1 }}
    </span>
    <span class="min-w-0 flex-1 text-base font-black leading-tight @max-sm/answers:text-sm @2xl/answers:order-first @2xl/answers:flex-none @2xl/answers:pr-8 @2xl/answers:text-lg">{{ option.label }}</span>
    <Transition
      enter-active-class="animate-option-check"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-75"
      @after-enter="handleSelectionEnterEnd"
    >
      <CircleCheckmarkIcon
        v-if="selected"
        class="size-7 shrink-0 text-pg-green @2xl/answers:absolute @2xl/answers:right-3 @2xl/answers:top-3"
        fill="currentColor"
        aria-hidden="true"
      />
    </Transition>
  </button>
</template>

<script setup>
import CircleCheckmarkIcon from './icons/CircleCheckmarkIcon.vue'

const props = defineProps({
  option: {
    type: Object,
    required: true,
  },
  selected: {
    type: Boolean,
    default: false,
  },
  animateSelection: {
    type: Boolean,
    default: false,
  },
  optionIndex: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['select', 'selection-animation-end'])

function handleSelectionEnterEnd() {
  if (props.animateSelection) {
    emit('selection-animation-end', props.option.id)
  }
}
</script>
