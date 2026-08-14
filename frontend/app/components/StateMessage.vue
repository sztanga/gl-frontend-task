<template>
  <PromoGuyHeroShell
    class="state-message"
    :tone="shellTone"
    role="status"
    :aria-live="tone === 'loading' ? 'polite' : 'assertive'"
    players-class="opacity-80 max-md:opacity-50"
  >
    <div
      class="mb-5 inline-flex min-h-10 items-center gap-3 rounded-pg border px-4 text-xs font-black uppercase tracking-normal"
      :class="badgeClass"
    >
      <span
        class="state-message__indicator"
        :class="{ 'state-message__indicator--loading': tone === 'loading' }"
        aria-hidden="true"
      />
      <span>
        {{ eyebrow }}
      </span>
    </div>

    <h2 class="font-heading m-0 max-w-xl text-5xl uppercase leading-none text-pg-panel @md:text-6xl @lg:text-7xl">
      {{ title }}
    </h2>

    <p class="mt-4 max-w-sm text-lg leading-relaxed text-pg-panel max-md:max-w-xs max-md:text-base">
      {{ message }}
    </p>

    <BaseButton
      v-if="actionLabel"
      class="mt-8 max-w-44"
      :block="false"
      @click="$emit('action')"
    >
      {{ actionLabel }}
    </BaseButton>

    <template #overlay>
      <div
        class="state-message__mockup absolute bottom-5 right-8 z-20 hidden w-72 rounded-pg border border-white/15 bg-black/45 p-4 backdrop-blur-sm lg:block"
        aria-hidden="true"
      >
        <div class="mb-4 flex items-center justify-between">
          <span class="h-3 w-24 rounded-full bg-white/24" />
          <span class="h-3 w-10 rounded-full bg-pg-yellow" />
        </div>
        <div class="grid gap-3">
          <span
            v-for="row in mockupRows"
            :key="row"
            class="h-12 rounded-pg border border-white/10 bg-white/10"
          />
        </div>
      </div>
    </template>
  </PromoGuyHeroShell>
</template>

<script setup>
const props = defineProps({
  eyebrow: {
    type: String,
    default: 'Casino finder',
  },
  title: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  actionLabel: {
    type: String,
    default: '',
  },
  tone: {
    type: String,
    default: 'neutral',
  },
})

defineEmits(['action'])

const shellTone = computed(() => {
  if (['error', 'warning', 'loading'].includes(props.tone)) {
    return props.tone
  }

  return 'default'
})

const badgeClass = computed(() => {
  if (props.tone === 'error') {
    return 'border-red-300/40 bg-red-950/40 text-red-100'
  }

  if (props.tone === 'warning') {
    return 'border-pg-yellow/50 bg-pg-yellow/15 text-pg-yellow'
  }

  return 'border-white/20 bg-black/30 text-pg-panel'
})

const mockupRows = computed(() => (props.tone === 'loading' ? 3 : 2))
</script>

<style scoped>
.state-message__indicator {
  width: 0.625rem;
  height: 0.625rem;
  border-radius: 999px;
  background: currentColor;
  box-shadow: 0 0 0 4px rgb(255 255 255 / 10%);
}

.state-message__indicator--loading {
  animation: state-message-pulse 1s ease-in-out infinite;
}

.promo-guy-hero-shell--loading .state-message__mockup span {
  overflow: hidden;
  position: relative;
}

.promo-guy-hero-shell--loading .state-message__mockup span::after {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgb(255 255 255 / 18%), transparent);
  animation: state-message-shimmer 1.4s ease-in-out infinite;
  content: "";
  transform: translateX(-100%);
}

@keyframes state-message-pulse {
  0%,
  100% {
    opacity: 0.45;
    transform: scale(0.82);
  }

  50% {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes state-message-shimmer {
  100% {
    transform: translateX(100%);
  }
}
</style>
