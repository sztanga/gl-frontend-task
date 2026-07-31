<template>
  <section
    class="recommendation-list"
    aria-labelledby="recommendation-title"
  >
    <header class="recommendation-list__header">
      <div class="recommendation-list__intro">
        <p class="recommendation-list__small-text">
          Your results
        </p>
        <div class="recommendation-list__heading">
          <h2 id="recommendation-title">
            Casino recommendations
          </h2>
          <p>
            Ranked by how closely each casino matches your answers.
          </p>
        </div>
      </div>

      <BaseButton
        variant="secondary"
        @click="emit('startOver')"
      >
        Start over
      </BaseButton>
    </header>

    <ol class="recommendation-list__items">
      <li
        v-for="(recommendation, recommendationIndex) in recommendations"
        :key="recommendation.casino.id"
      >
        <RecommendationCard
          :rank="recommendationIndex + 1"
          :recommendation="recommendation"
          :recommended="recommendationIndex === 0"
        />
      </li>
    </ol>
  </section>
</template>

<script setup lang="ts">
import type { CasinoRecommendation } from "../../../shared/types";

interface RecommendationListProps {
  recommendations: CasinoRecommendation[];
}

defineProps<RecommendationListProps>();

const emit = defineEmits<{
  startOver: [];
}>();
</script>
