<template>
  <main class="min-h-svh bg-pg-page p-4 md:p-8 xl:p-14">
    <div class="mx-auto w-full max-w-promo-guy-grid">
      <RegularFadeTransition mode="out-in">
        <StateMessage
          v-if="pending"
          key="loading"
          eyebrow="Loading"
          title="Loading casino finder"
          message="We are retrieving the latest questions and casino bonuses."
          tone="loading"
        />

        <StateMessage
          v-else-if="error"
          key="error"
          eyebrow="API error"
          title="The finder could not load"
          message="The assessment API did not return usable data. Try loading it again."
          action-label="Try again"
          tone="error"
          @action="refresh"
        />

        <StateMessage
          v-else-if="isEmpty"
          key="empty"
          eyebrow="Empty data"
          title="No casino finder data is available"
          message="The API returned no questions or casino bonuses."
          action-label="Try again"
          tone="warning"
          @action="refresh"
        />

        <CasinoFinder
          v-else
          key="finder"
          :questions="assessment.questions"
          :casinos="assessment.casinos"
        />
      </RegularFadeTransition>
    </div>
  </main>
</template>

<script setup>
useHead({
  title: 'Casino Finder',
  meta: [
    {
      name: 'description',
      content: 'Answer a few questions to find a matching casino bonus.',
    },
  ],
})

const {
  data: assessment,
  pending,
  error,
  refresh,
} = useFetch('/api/assessment')

const isEmpty = computed(() => {
  if (!assessment.value) {
    return true
  }

  return assessment.value.questions.length === 0 || assessment.value.casinos.length === 0
})
</script>
