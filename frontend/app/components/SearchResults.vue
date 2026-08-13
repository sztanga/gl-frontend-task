<template>
  <section
    class="@container mx-auto w-full rounded-pg border border-pg-border bg-pg-panel shadow-panel"
    aria-labelledby="results-title"
  >
    <div class="grid justify-items-center gap-5 p-5 text-center @3xl:p-8">
      <div class="flex max-w-2xl flex-col items-center gap-5">
        <div>
          <p class="mb-2 text-xs font-black uppercase tracking-wide text-pg-yellow-dark">
            Your result
          </p>
          <h2 id="results-title" class="font-heading m-0 text-5xl leading-none @3xl:text-6xl">
            {{ bestMatch ? 'Your best casino match' : 'No casino match found' }}
          </h2>
          <p class="mt-2.5 leading-normal text-pg-muted">
            {{ bestMatch
              ? 'Your answers changed the ranking below. Start over any time to compare another path.'
              : 'Try a different answer combination to find a closer match from the available bonuses.' }}
          </p>
        </div>
        <BaseButton
          class="@3xl:w-auto"
          variant="secondary"
          @click="$emit('restart')"
        >
          Start over
        </BaseButton>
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
          <CasinoBonusCard
            :casino="bestMatch.casino"
            :score="bestMatch.score"
            :total-answers="totalAnswers"
            :rank="1"
            featured
          />
        </div>

        <div v-if="alternatives.length > 0" class="grid justify-items-center gap-3.5">
          <h3 class="font-heading mt-2.5 text-4xl leading-none">
            Other close matches
          </h3>
          <div class="grid grid-cols-1 justify-items-center gap-4 @2xl:grid-cols-3">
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
})

defineEmits(['restart'])
</script>
