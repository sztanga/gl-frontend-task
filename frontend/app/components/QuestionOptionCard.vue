<template>
  <button
    class="relative flex min-h-44 cursor-pointer flex-col items-start justify-between rounded-pg border border-pg-panel/15 bg-pg-panel/10 p-5 text-left text-pg-panel shadow-option transition hover:-translate-y-px hover:border-pg-yellow/70"
    :class="{ 'border-pg-yellow bg-pg-yellow/15 shadow-option-selected': selected }"
    type="button"
    :aria-pressed="selected"
    @click="$emit('select', option.id)"
  >
    <Transition
      enter-active-class="animate-option-check"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-75"
      @after-enter="handleSelectionEnterEnd"
    >
      <span
        v-if="selected"
        class="absolute right-3 top-3 grid size-7 place-items-center rounded-md border-2 border-pg-green bg-pg-green text-sm font-black leading-none text-pg-panel"
        aria-hidden="true"
      >
        ✓
      </span>
    </Transition>
    <span class="pr-8 text-lg font-black leading-tight">{{ option.label }}</span>
    <span class="grid size-12 place-items-center rounded-pg bg-pg-yellow text-2xl font-black text-pg-ink" aria-hidden="true">
      {{ optionIndex + 1 }}
    </span>
  </button>
</template>

<script setup>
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
