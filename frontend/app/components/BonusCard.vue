<script setup lang="ts">
import type { RankedCasino } from '~/types/assessment'

const props = withDefaults(defineProps<{
  casino: RankedCasino
  highlighted?: boolean
  showMatchScore?: boolean
}>(), {
  highlighted: false,
  showMatchScore: false,
})

const features = computed(() => {
  const list = Array.isArray(props.casino.features) ? props.casino.features : []
  return list.slice(0, 3)
})

const bonus = computed(() => props.casino.bonus || { title: '' })

const ctaLabel = computed(() => bonus.value.ctaLabel || `Play at ${props.casino.name}`)
const ctaUrl = computed(() => bonus.value.ctaUrl || '#')
const matchScore = computed(() => Number(props.casino.matchScore) || 0)
const showBadge = computed(() => {
  if (props.highlighted) {
    return true
  }

  return props.showMatchScore && matchScore.value > 0
})
</script>

<template>
  <article
    class="bonus-card"
    :class="{ 'bonus-card--highlighted': highlighted }"
  >
    <div class="bonus-card__header">
      <span
        v-if="showBadge"
        class="bonus-card__badge"
      >
        <span class="bonus-card__star" aria-hidden="true">★</span>
        <span v-if="highlighted">Best match</span>
        <span v-else>{{ matchScore }} matches</span>
      </span>

      <h3 class="bonus-card__brand">
        {{ casino.name }}
      </h3>
    </div>

    <ul v-if="features.length" class="bonus-card__stats">
      <li
        v-for="(feature, index) in features"
        :key="`${casino.id}-feature-${index}`"
        class="bonus-card__stat"
      >
        <span class="bonus-card__stat-value">{{ feature }}</span>
      </li>
    </ul>

    <div class="bonus-card__offer">
      <p class="bonus-card__review">
        {{ casino.name }} review
      </p>
      <p class="bonus-card__offer-title">
        {{ bonus.title }}
      </p>
    </div>

    <div v-if="bonus.terms" class="bonus-card__terms">
      <p>{{ bonus.terms }}</p>
    </div>

    <a
      class="bonus-card__cta"
      :href="ctaUrl"
      target="_blank"
      rel="noopener noreferrer"
    >
      {{ ctaLabel }}
    </a>
  </article>
</template>
