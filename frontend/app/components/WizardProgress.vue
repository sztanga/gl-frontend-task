<script setup>
defineProps({
  current: {
    type: Number,
    required: true,
  },
  total: {
    type: Number,
    required: true,
  },
  ratio: {
    type: Number,
    required: true,
  },
})
</script>

<template>
  <div class="wizard-progress" aria-live="polite">
    <div class="wizard-progress__meta">
      <span class="wizard-progress__label">Question</span>
      <span class="wizard-progress__count">{{ current }} / {{ total }}</span>
    </div>
    <div
      class="wizard-progress__track"
      role="progressbar"
      :aria-valuenow="current"
      :aria-valuemin="1"
      :aria-valuemax="total"
      :aria-label="`Question ${current} of ${total}`"
    >
      <div
        class="wizard-progress__fill"
        :style="{ width: `${Math.round(ratio * 100)}%` }"
      />
    </div>
  </div>
</template>
