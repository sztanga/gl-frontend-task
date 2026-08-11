<script setup>
defineProps({
  canGoBack: {
    type: Boolean,
    default: false,
  },
  canNext: {
    type: Boolean,
    default: false,
  },
  nextLabel: {
    type: String,
    default: 'Next',
  },
})

defineEmits(['back', 'next'])
</script>

<template>
  <div class="wizard-nav">
    <button
      type="button"
      class="wizard-nav__button wizard-nav__button--ghost"
      :disabled="!canGoBack"
      @click="$emit('back')"
    >
      Back
    </button>
    <button
      type="button"
      class="wizard-nav__button wizard-nav__button--primary"
      :disabled="!canNext"
      @click="$emit('next')"
    >
      {{ nextLabel }}
    </button>
  </div>
</template>
