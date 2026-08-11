<script setup lang="ts">
withDefaults(defineProps<{
  canGoBack?: boolean
  canNext?: boolean
  nextLabel?: string
}>(), {
  canGoBack: false,
  canNext: false,
  nextLabel: 'Next',
})

defineEmits<{
  back: []
  next: []
}>()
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
