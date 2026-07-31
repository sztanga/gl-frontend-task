<template>
  <div class="recommendation-card-wrapper">
    <span class="recommendation-card__rank">
      {{ rank }}
    </span>

    <article
      class="recommendation-card"
      :class="{ 'recommendation-card--recommended': recommended }"
    >
      <p
        v-if="recommended"
        class="recommendation-card__recommended-label"
      >
        Recommended
      </p>

      <header class="recommendation-card__brand">
        <h3>{{ recommendation.casino.name }}</h3>
      </header>

      <ul class="recommendation-card__features">
        <li
          v-for="feature in recommendation.casino.features"
          :key="feature"
        >
          <BaseInfoBlock :title="feature" />
        </li>
      </ul>

      <div class="recommendation-card__offer">
        <BaseInfoBlock
          small-text="Bonus"
          :title="recommendation.casino.bonus.title"
          :subtitle="recommendation.casino.description"
        />
      </div>

      <p class="recommendation-card__terms">
        {{ recommendation.casino.bonus.terms }}
      </p>

      <a
        class="button button--primary recommendation-card__action"
        :href="recommendation.casino.bonus.ctaUrl"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ recommendation.casino.bonus.ctaLabel }}
      </a>
    </article>
  </div>
</template>

<script setup lang="ts">
import type { CasinoRecommendation } from "../../../shared/types";

interface RecommendationCardProps {
  rank: number;
  recommendation: CasinoRecommendation;
  recommended?: boolean;
}

const {
  rank,
  recommendation,
  recommended = false,
} = defineProps<RecommendationCardProps>();
</script>
