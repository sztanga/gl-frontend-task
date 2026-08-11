<script setup lang="ts">
import type { RankedCasino } from '~/types/assessment'

defineProps<{
  casinos: RankedCasino[]
}>()

defineEmits<{
  restart: []
}>()
</script>

<template>
  <section class="recommendation-results" aria-labelledby="finder-heading">
    <header class="recommendation-results__header">
      <p class="recommendation-results__eyebrow">Your match</p>
      <h2 id="finder-heading" class="recommendation-results__title">
        Recommended casinos and bonuses
      </h2>
      <p class="recommendation-results__lead">
        Ranked by how well each offer matches your answers.
      </p>
    </header>

    <p v-if="casinos.length === 0" class="recommendation-results__empty">
      No matching casinos for these answers. Try again with different choices.
    </p>

    <div v-else class="recommendation-results__grid">
      <BonusCard
        v-for="(casino, index) in casinos"
        :key="casino.id"
        :casino="casino"
        :highlighted="index === 0"
        show-match-score
      />
    </div>

    <div class="recommendation-results__actions">
      <button
        type="button"
        class="recommendation-results__restart"
        @click="$emit('restart')"
      >
        Start over
      </button>
    </div>
  </section>
</template>
