<template>
  <section
    class="@container mx-auto w-full"
    aria-labelledby="results-title"
  >
    <div class="grid justify-items-center gap-5 pb-8 text-center">
      <div class="flex min-w-0 max-w-2xl flex-col items-center gap-5">
        <div class="min-w-0 max-w-full">
          <img
            class="mx-auto mb-4 h-auto w-28"
            :class="{ 'casino-finder__logo-transition': enableSharedTransitions }"
            src="/images/promoguy/promoguy-logo.svg"
            alt="PromoGuy"
          >
          <p class="mb-2 text-xs font-black uppercase tracking-wide text-pg-yellow-dark">
            Your result
          </p>
          <div class="relative mx-auto grid max-w-full justify-items-center gap-1 @md:block @md:px-16">
            <div
              v-if="bestMatch"
              class="flex justify-center gap-3 text-3xl leading-none @md:contents @md:text-5xl"
              aria-hidden="true"
            >
              <span class="@md:absolute @md:left-0 @md:top-1/2 @md:-translate-y-1/2">🌟</span>
              <span class="@md:absolute @md:right-0 @md:top-1/2 @md:-translate-y-1/2">🌟</span>
            </div>
            <h2
              id="results-title"
              class="font-heading m-0 max-w-full text-4xl leading-none @md:text-5xl @3xl:text-6xl"
              :class="{ 'casino-finder__title-transition': enableSharedTransitions }"
            >
              {{ bestMatch ? 'Your best casino match' : 'No casino match found' }}
            </h2>
          </div>
          <p class="mx-auto mt-2.5 max-w-full leading-normal text-pg-muted">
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
        <div class="bonus-card-container flex justify-center w-full">
          <div class="relative max-md:contents">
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
          <h3 class="font-heading mt-2.5 text-3xl leading-none @md:text-4xl">
            Other close matches
          </h3>
          <p class="m-0 max-w-xl text-sm leading-normal text-pg-muted">
            These casinos also match part of your answer profile and may be worth comparing.
          </p>
          <div class="bonus-card-container flex w-full flex-wrap justify-center gap-4">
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
