<template>
  <article
    class="bonus-card"
    :class="{ 'bonus-card--featured': featured }"
  >
    <div class="bonus-card__brand">
      <span class="bonus-card__badge">
        {{ badgeLabel }}
      </span>
      <div>
        <h3 class="bonus-card__title">
          {{ casino.name }}
        </h3>
      </div>
    </div>

    <div class="bonus-card__stats" :aria-label="`${casino.name} features`">
      <div
        v-for="(feature, index) in casino.features"
        :key="feature"
        class="bonus-card__stat"
      >
        <span class="bonus-card__stat-label">Feature {{ index + 1 }}</span>
        <strong class="bonus-card__stat-value">{{ feature }}</strong>
      </div>
    </div>

    <div class="bonus-card__summary">
      <p class="bonus-card__description">
        {{ casino.description }}
      </p>
      <strong class="bonus-card__bonus-title">
        {{ casino.bonus.title }}
      </strong>
    </div>

    <p class="bonus-card__terms">
      {{ casino.bonus.terms }}
    </p>

    <a
      class="bonus-card__cta"
      :href="casino.bonus.ctaUrl"
      target="_blank"
      rel="noreferrer"
    >
      {{ casino.bonus.ctaLabel }}
    </a>
  </article>
</template>

<script setup>
const props = defineProps({
  casino: {
    type: Object,
    required: true,
  },
  score: {
    type: Number,
    default: null,
  },
  totalAnswers: {
    type: Number,
    default: null,
  },
  rank: {
    type: Number,
    default: null,
  },
  featured: {
    type: Boolean,
    default: false,
  },
})

const badgeLabel = computed(() => {
  if (typeof props.score === 'number' && typeof props.totalAnswers === 'number') {
    return props.featured
      ? `Best match ${props.score}/${props.totalAnswers}`
      : `Match ${props.score}/${props.totalAnswers}`
  }

  return props.rank ? `Offer #${props.rank}` : 'Casino bonus'
})

</script>
