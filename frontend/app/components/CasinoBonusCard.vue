<template>
  <article
    class="bonus-card"
    :class="cardClass"
  >
    <div class="bonus-card__brand">
      <span class="bonus-card__badge">
        {{ badgeLabel }}
      </span>
      <div class="bonus-card__logo" aria-hidden="true">
        {{ initials }}
      </div>
      <div>
        <p class="bonus-card__kicker">
          {{ kicker }}
        </p>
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

    <div class="bonus-card__terms">
      <span class="bonus-card__terms-label">Offer terms</span>
      <p class="bonus-card__terms-text">
        {{ casino.bonus.terms }}
      </p>
    </div>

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

const toneClass = computed(() => {
  const source = props.rank === null ? 0 : props.rank - 1

  return `bonus-card--tone-${source % 4}`
})

const cardClass = computed(() => {
  return {
    [toneClass.value]: true,
    'bonus-card--featured': props.featured,
  }
})

const initials = computed(() => props.casino.name
  .split(/\s+/)
  .filter(Boolean)
  .slice(0, 2)
  .map(word => word.charAt(0).toUpperCase())
  .join(''))

const kicker = computed(() => (props.featured ? 'Recommended casino' : 'Casino bonus'))

const badgeLabel = computed(() => {
  if (typeof props.score === 'number' && typeof props.totalAnswers === 'number') {
    return props.featured
      ? `Best match ${props.score}/${props.totalAnswers}`
      : `Match ${props.score}/${props.totalAnswers}`
  }

  return props.rank ? `Offer #${props.rank}` : 'Casino bonus'
})

</script>
