<template>
  <section
    class="question-panel"
    :aria-labelledby="`question-${question.id}`"
  >
    <div class="question-panel__intro">
      <p class="question-panel__count">
        Question {{ questionNumber }} of {{ totalQuestions }}
      </p>
      <h2
        :id="`question-${question.id}`"
        class="question-panel__title"
      >
        {{ question.title }}
      </h2>
      <p class="question-panel__instruction">
        Choose the answer that fits you best.
      </p>
    </div>

    <div class="question-panel__answer-area">
      <div
        class="question-panel__options"
        role="group"
        :aria-labelledby="`question-${question.id}`"
      >
        <BaseAnswerOption
          v-for="option in question.options"
          :key="option.id"
          :label="option.label"
          :selected="selectedAnswer === option.id"
          @select="emit('select', option.id)"
        />
      </div>

      <p
        v-if="validationMessage"
        class="question-panel__validation"
        role="alert"
      >
        {{ validationMessage }}
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import type {
  AssessmentOptionId,
  AssessmentQuestion,
} from "../../../shared/types";

interface QuestionPanelProps {
  question: AssessmentQuestion;
  questionNumber: number;
  selectedAnswer?: AssessmentOptionId;
  totalQuestions: number;
  validationMessage: string | null;
}

const {
  question,
  questionNumber,
  selectedAnswer,
  totalQuestions,
  validationMessage,
} = defineProps<QuestionPanelProps>();

const emit = defineEmits<{
  select: [answerId: AssessmentOptionId];
}>();
</script>
