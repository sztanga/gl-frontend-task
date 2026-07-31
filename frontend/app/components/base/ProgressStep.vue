<template>
  <li
    :class="['progress-step', `progress-step--${status}`]"
    :aria-current="status === 'current' ? 'step' : undefined"
  >
    <span
      class="progress-step__circle"
      aria-hidden="true"
    >
      {{ number }}
    </span>
    <span class="progress-step__label">
      {{ label }}
    </span>
  </li>
</template>

<script setup lang="ts">
type ProgressStepStatus = "completed" | "current" | "upcoming";

interface ProgressStepProps {
  label: string;
  number: number;
  status: ProgressStepStatus;
}

const {
  label,
  number,
  status,
} = defineProps<ProgressStepProps>();
</script>
