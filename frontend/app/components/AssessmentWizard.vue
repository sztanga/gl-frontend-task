<script setup>
defineProps({
  currentQuestion: {
    type: Object,
    required: true,
  },
  selectedOptionId: {
    type: String,
    default: null,
  },
  progress: {
    type: Object,
    required: true,
  },
  canGoBack: {
    type: Boolean,
    default: false,
  },
  canNext: {
    type: Boolean,
    default: false,
  },
  validationMessage: {
    type: String,
    default: '',
  },
  isLastStep: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['select', 'back', 'next'])
</script>

<template>
  <div class="assessment-wizard">
    <header class="assessment-wizard__intro">
      <p class="assessment-wizard__eyebrow">Casino finder</p>
      <h1 id="finder-heading" class="assessment-wizard__title">
        Find your
        <span>best bonus.</span>
      </h1>
      <p class="assessment-wizard__lead">
        Answer a few questions and we will rank casinos that fit your preferences.
      </p>
    </header>

    <WizardProgress
      :current="progress.current"
      :total="progress.total"
      :ratio="progress.ratio"
    />

    <QuestionStep
      :title="currentQuestion.title"
      :options="currentQuestion.options"
      :selected-option-id="selectedOptionId"
      :validation-message="validationMessage"
      @select="$emit('select', $event)"
    />

    <WizardNav
      :can-go-back="canGoBack"
      :can-next="canNext"
      :next-label="isLastStep ? 'See results' : 'Next'"
      @back="$emit('back')"
      @next="$emit('next')"
    />
  </div>
</template>
