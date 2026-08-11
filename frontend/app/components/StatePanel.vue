<script setup lang="ts">
type StateVariant = 'loading' | 'empty' | 'error'

defineProps<{
  variant: StateVariant
  message?: string
}>()

defineEmits<{
  retry: []
}>()

const titles: Record<StateVariant, string> = {
  loading: 'Loading recommendations…',
  empty: 'No casinos available',
  error: 'Something went wrong',
}

const defaults: Record<StateVariant, string> = {
  loading: 'Fetching questions and casino offers.',
  empty: 'The assessment catalog came back empty. Try again later.',
  error: 'We could not load the assessment data.',
}
</script>

<template>
  <section
    class="state-panel"
    :aria-busy="variant === 'loading'"
    :aria-live="variant === 'loading' ? 'polite' : 'assertive'"
  >
    <div v-if="variant === 'loading'" class="state-panel__spinner" aria-hidden="true" />

    <h1 class="state-panel__title">
      {{ titles[variant] }}
    </h1>

    <p class="state-panel__message">
      {{ message || defaults[variant] }}
    </p>

    <button
      v-if="variant === 'error' || variant === 'empty'"
      type="button"
      class="state-panel__retry"
      @click="$emit('retry')"
    >
      Try again
    </button>
  </section>
</template>
