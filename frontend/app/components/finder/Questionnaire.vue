<template>
  <div class="finder-questionnaire">
    <FinderProgress
      :current-question-index="currentQuestionIndex"
      :questions="questions"
    />

    <FinderQuestionPanel
      :question="currentQuestion"
      :question-number="currentQuestionIndex + 1"
      :selected-answer="currentAnswer"
      :total-questions="questions.length"
      :validation-message="validationMessage"
      @select="emit('select', $event)"
    />

    <FinderNavigation
      :can-go-back="canGoBack"
      @back="emit('back')"
      @next="emit('next')"
    />
  </div>
</template>

<script setup lang="ts">
import type {
  AssessmentOptionId,
  AssessmentQuestion,
} from "../../../shared/types";

interface FinderQuestionnaireProps {
  canGoBack: boolean;
  currentAnswer?: AssessmentOptionId;
  currentQuestion: AssessmentQuestion;
  currentQuestionIndex: number;
  questions: AssessmentQuestion[];
  validationMessage: string | null;
}

defineProps<FinderQuestionnaireProps>();

const emit = defineEmits<{
  back: [];
  next: [];
  select: [answerId: AssessmentOptionId];
}>();
</script>
