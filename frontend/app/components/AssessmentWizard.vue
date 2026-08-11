<script setup lang="ts">
import type { AssessmentQuestion, QuizProgress } from '~/types/assessment'

defineProps<{
  currentQuestion: AssessmentQuestion
  selectedOptionId?: string | null
  progress: QuizProgress
  canGoBack?: boolean
  canNext?: boolean
  validationMessage?: string
  isLastStep?: boolean
}>()

defineEmits<{
  select: [optionId: string]
  back: []
  next: []
}>()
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
