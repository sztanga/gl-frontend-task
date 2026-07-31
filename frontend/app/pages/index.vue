<template>
  <main
    class="page-wrapper"
    aria-labelledby="page-title"
  >
    <div
      class="page-wrapper__content finder-page"
      :class="{ 'finder-page--recommendations': isRecommendation }"
    >
      <header class="finder-page__header">
        <p>Casino finder</p>
        <h1 id="page-title">
          Find your
          <span>casino.</span>
        </h1>
      </header>

      <section
        v-if="isLoading"
        class="finder-state finder-state--loading"
        aria-live="polite"
      >
        <p class="finder-state__small-text">
          Loading
        </p>
        <h2>Preparing your casino finder…</h2>
      </section>

      <section
        v-else-if="error"
        class="finder-state finder-state--error"
        role="alert"
      >
        <p class="finder-state__small-text">
          Something went wrong
        </p>
        <div class="finder-state__message">
          <h2>We could not load the casino finder.</h2>
          <p>Check that the API is running, then try again.</p>
        </div>
        <BaseButton @click="retry">
          Try again
        </BaseButton>
      </section>

      <section
        v-else-if="hasEmptyData"
        class="finder-state finder-state--empty"
      >
        <p class="finder-state__small-text">
          No results
        </p>
        <div class="finder-state__message">
          <h2>The casino finder has no questions or casinos yet.</h2>
          <p>Please try again later.</p>
        </div>
      </section>

      <FinderQuestionnaire
        v-else-if="currentQuestion && !isRecommendation"
        :can-go-back="canGoBack"
        :current-answer="currentAnswer"
        :current-question="currentQuestion"
        :current-question-index="currentQuestionIndex"
        :questions="questions"
        :validation-message="validationMessage"
        @back="goBack"
        @next="goNext"
        @select="selectAnswer"
      />

      <RecommendationList
        v-else-if="isRecommendation"
        :recommendations="recommendations"
        @start-over="startOver"
      />

      <section
        v-else
        class="finder-state"
      >
        <h2>The casino finder is unavailable.</h2>
        <BaseButton @click="retry">
          Try again
        </BaseButton>
      </section>
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { AssessmentPayload } from "../../shared/types";

const {
  data,
  error,
  refresh,
  status,
} = await useFetch<AssessmentPayload>("/api/assessment");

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

const {
  canGoBack,
  currentAnswer,
  currentQuestion,
  currentQuestionIndex,
  goBack,
  goNext,
  isRecommendation,
  recommendations,
  selectAnswer,
  startOver,
  validationMessage,
} = useCasinoFinder(questions, casinos);

const retry = (): void => {
  void refresh();
};
</script>
