<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
  selected: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['select'])
</script>

<template>
  <button
    type="button"
    class="option-button"
    :class="{ 'option-button--selected': selected }"
    :aria-pressed="selected"
    @click="$emit('select')"
  >
    <span class="option-button__marker" aria-hidden="true" />
    <span class="option-button__label">{{ label }}</span>
  </button>
</template>
