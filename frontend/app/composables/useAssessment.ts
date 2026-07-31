import { computed } from "vue";
import type { AssessmentPayload } from "../../shared/types";

export const useAssessment = () => {
  const {
    data,
    error,
    refresh,
    status,
  } = useFetch<AssessmentPayload>("/api/assessment");

  const questions = computed(() => data.value?.questions ?? []);
  const casinos = computed(() => data.value?.casinos ?? []);
  const isLoading = computed(
    () => status.value === "idle" || status.value === "pending",
  );
  const hasEmptyData = computed(
    () =>
      data.value !== undefined &&
      (questions.value.length === 0 || casinos.value.length === 0),
  );

  return {
    casinos,
    error,
    hasEmptyData,
    isLoading,
    questions,
    refresh,
  };
};
