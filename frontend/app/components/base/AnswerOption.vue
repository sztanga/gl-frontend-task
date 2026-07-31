<template>
  <button
    class="answer-option"
    :class="{ 'answer-option--selected': selected }"
    type="button"
    :aria-pressed="selected"
    @click="emit('select')"
  >
    {{ label }}
  </button>
</template>

<script setup lang="ts">
interface AnswerOptionProps {
  label: string;
  selected?: boolean;
}

const {
  label,
  selected = false,
} = defineProps<AnswerOptionProps>();

const emit = defineEmits<{
  select: [];
}>();
</script>
