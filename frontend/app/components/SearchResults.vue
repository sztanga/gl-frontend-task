<template>
  <section
    class="@container mx-auto w-full"
    aria-labelledby="results-title"
  >
    <div class="grid justify-items-center gap-5 pb-8 text-center">
      <div class="flex max-w-2xl flex-col items-center gap-5">
        <div>
          <img
            class="mx-auto mb-4 h-auto w-28"
            :class="{ 'casino-finder__logo-transition': enableSharedTransitions }"
            src="/images/promoguy/promoguy-logo.svg"
            alt="PromoGuy"
          >
          <p class="mb-2 text-xs font-black uppercase tracking-wide text-pg-yellow-dark">
            Your result
          </p>
          <h2
            id="results-title"
            class="font-heading m-0 text-5xl leading-none @3xl:text-6xl"
            :class="{ 'casino-finder__title-transition': enableSharedTransitions }"
          >
            {{ bestMatch ? '🌟 Your best casino match 🌟' : 'No casino match found' }}
          </h2>
          <p class="mt-2.5 leading-normal text-pg-muted">
            {{ bestMatch
              ? 'Your answers changed the ranking below. Start over any time to compare another path.'
              : 'Try a different answer combination to find a closer match from the available bonuses.' }}
          </p>
        </div>
      </div>

      <StateMessage
        v-if="!bestMatch"
        eyebrow="No match"
        title="No casino matched those answers"
        message="The current data set is small. Changing one answer is enough to run the finder again."
        action-label="Restart finder"
        tone="warning"
        @action="$emit('restart')"
      />

      <template v-else>
        <div class="flex justify-center w-full">
          <div class="relative">
            <ResultsCelebration />
            <CasinoBonusCard
              :casino="bestMatch.casino"
              :score="bestMatch.score"
              :total-answers="totalAnswers"
              :rank="1"
              featured
            />
          </div>
        </div>

        <BaseButton
          class="@3xl:w-80"
          variant="outline-secondary"
          @click="$emit('restart')"
        >
          Start over
        </BaseButton>

        <div v-if="alternatives.length > 0" class="grid w-full justify-items-center gap-3.5 mt-4">
          <hr class="my-3 w-full max-w-2xl border-0 border-t border-pg-border">
          <h3 class="font-heading mt-2.5 text-4xl leading-none">
            Other close matches
          </h3>
          <p class="m-0 max-w-xl text-sm leading-normal text-pg-muted">
            These casinos also match part of your answer profile and may be worth comparing.
          </p>
          <div class="flex flex-wrap justify-center gap-4">
            <CasinoBonusCard
              v-for="(recommendation, index) in alternatives"
              :key="recommendation.casino.id"
              :casino="recommendation.casino"
              :score="recommendation.score"
              :total-answers="totalAnswers"
              :rank="index + 2"
            />
          </div>
        </div>
      </template>
    </div>
  </section>
</template>

<script setup>
defineProps({
  bestMatch: {
    type: Object,
    default: null,
  },
  alternatives: {
    type: Array,
    default: () => [],
  },
  totalAnswers: {
    type: Number,
    required: true,
  },
  enableSharedTransitions: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['restart'])
</script>
