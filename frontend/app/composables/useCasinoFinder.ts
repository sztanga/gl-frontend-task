import { computed, readonly, ref, type Ref } from "vue";
import type {
  AssessmentOptionId,
  AssessmentQuestion,
  Casino,
  CasinoRecommendation,
  FinderStage,
  SelectedAnswers,
} from "../../shared/types";
import { rankCasinos } from "../utils/rankCasinos";

export const useCasinoFinder = (
  questions: Ref<AssessmentQuestion[]>,
  casinos: Ref<Casino[]>,
) => {
  const currentQuestionIndex = ref<number>(0);
  const selectedAnswers = ref<SelectedAnswers>({});
  const validationMessage = ref<string | null>(null);

  const currentQuestion = computed<AssessmentQuestion | undefined>(
    () => questions.value[currentQuestionIndex.value],
  );

  const isRecommendation = computed<boolean>(
    () =>
      questions.value.length > 0 &&
      currentQuestionIndex.value === questions.value.length,
  );

  const stage = computed<FinderStage>(() =>
    isRecommendation.value ? "recommendation" : "question",
  );

  const currentAnswer = computed<AssessmentOptionId | undefined>(() => {
    if (!currentQuestion.value) {
      return undefined;
    }

    return selectedAnswers.value[currentQuestion.value.id];
  });

  const selectedAnswerIds = computed<AssessmentOptionId[]>(() =>
    Object.values(selectedAnswers.value).filter(
      (answerId): answerId is AssessmentOptionId => answerId !== undefined,
    ),
  );

  const recommendations = computed<CasinoRecommendation[]>(() =>
    rankCasinos(casinos.value, selectedAnswerIds.value),
  );

  const canGoBack = computed<boolean>(() => currentQuestionIndex.value > 0);

  const currentStep = computed<number>(() => currentQuestionIndex.value + 1);

  const totalSteps = computed<number>(() => questions.value.length + 1);

  const selectAnswer = (answerId: AssessmentOptionId): void => {
    const question = currentQuestion.value;

    if (
      !question ||
      !question.options.some((option) => option.id === answerId)
    ) {
      return;
    }

    selectedAnswers.value = {
      ...selectedAnswers.value,
      [question.id]: answerId,
    };
    validationMessage.value = null;
  };

  const goNext = (): boolean => {
    const question = currentQuestion.value;

    if (!question || isRecommendation.value) {
      return false;
    }

    if (!selectedAnswers.value[question.id]) {
      validationMessage.value = "Select an answer before continuing.";

      return false;
    }

    validationMessage.value = null;
    currentQuestionIndex.value += 1;

    return true;
  };

  const goBack = (): boolean => {
    if (!canGoBack.value) {
      return false;
    }

    validationMessage.value = null;
    currentQuestionIndex.value -= 1;

    return true;
  };

  const startOver = (): void => {
    currentQuestionIndex.value = 0;
    selectedAnswers.value = {};
    validationMessage.value = null;
  };

  return {
    canGoBack,
    currentAnswer,
    currentQuestion,
    currentQuestionIndex: readonly(currentQuestionIndex),
    currentStep,
    goBack,
    goNext,
    isRecommendation,
    recommendations,
    selectedAnswers: readonly(selectedAnswers),
    selectAnswer,
    stage,
    startOver,
    totalSteps,
    validationMessage: readonly(validationMessage),
  };
};
