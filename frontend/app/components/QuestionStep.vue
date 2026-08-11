<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  options: {
    type: Array,
    required: true,
  },
  selectedOptionId: {
    type: String,
    default: null,
  },
  validationMessage: {
    type: String,
    default: '',
  },
})

defineEmits(['select'])
</script>

<template>
  <section class="question-step" aria-labelledby="question-title">
    <h2 id="question-title" class="question-step__title">
      {{ title }}
    </h2>

    <div class="question-step__options" role="group" aria-labelledby="question-title">
      <OptionButton
        v-for="option in options"
        :key="option.id"
        :label="option.label"
        :selected="selectedOptionId === option.id"
        @select="$emit('select', option.id)"
      />
    </div>

    <p
      v-if="validationMessage"
      class="question-step__error"
      role="alert"
    >
      {{ validationMessage }}
    </p>
  </section>
</template>
