<template>
  <nav
    class="finder-progress"
    aria-label="Casino finder progress"
  >
    <ol
      class="finder-progress__list"
      :style="{ gridTemplateColumns: progressColumns }"
    >
      <BaseProgressStep
        v-for="item in progressItems"
        :key="item.number"
        :label="item.label"
        :number="item.number"
        :status="item.status"
      />
    </ol>
  </nav>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { AssessmentQuestion } from "../../../shared/types";

type ProgressStepStatus = "completed" | "current" | "upcoming";

interface FinderProgressProps {
  currentQuestionIndex: number;
  questions: AssessmentQuestion[];
}

interface ProgressItem {
  label: string;
  number: number;
  status: ProgressStepStatus;
}

const props = defineProps<FinderProgressProps>();

const getStepStatus = (stepIndex: number): ProgressStepStatus => {
  if (stepIndex < props.currentQuestionIndex) {
    return "completed";
  }

  return stepIndex === props.currentQuestionIndex ? "current" : "upcoming";
};

const progressItems = computed<ProgressItem[]>(() => [
  ...props.questions.map((question, questionIndex) => ({
    label: question.id,
    number: questionIndex + 1,
    status: getStepStatus(questionIndex),
  })),
  {
    label: "Recommendation",
    number: props.questions.length + 1,
    status: getStepStatus(props.questions.length),
  },
]);

const progressColumns = computed(
  () => `repeat(${progressItems.value.length}, minmax(0, 1fr))`,
);
</script>
