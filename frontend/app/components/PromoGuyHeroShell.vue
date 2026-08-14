<template>
  <component
    :is="as"
    class="promo-guy-hero-shell @container relative isolate min-h-96 overflow-hidden rounded-pg text-pg-panel"
    :class="toneClass"
    :aria-label="ariaLabel || undefined"
    :role="role || undefined"
    :aria-live="ariaLive || undefined"
  >
    <img
      v-if="showLogo"
      class="absolute right-6 top-6 z-30 h-auto w-28 md:right-9 md:top-9 md:w-32"
      :class="logoClass"
      src="/images/promoguy/promoguy-logo.svg"
      alt="PromoGuy"
    >

    <slot v-if="hasCustomBody" name="aside" />

    <div
      v-else
      class="relative z-20 w-full py-9 pl-8 pr-0 md:w-1/2 lg:py-16 lg:pl-24 max-md:px-6 max-md:pb-64 max-md:pt-40"
      :class="contentClass"
    >
      <slot />
    </div>

    <img
      v-if="showPlayers"
      class="absolute -bottom-px right-9 z-10 h-auto max-h-full w-5/12 max-w-xl object-contain object-bottom lg:right-36 max-md:-right-8 max-md:h-72 max-md:w-auto max-md:max-w-md max-md:opacity-95"
      :class="playersClass"
      src="/images/promoguy/hero-football-players.png"
      alt=""
      aria-hidden="true"
    >

    <slot name="overlay" />
  </component>
</template>

<script setup>
const props = defineProps({
  as: {
    type: String,
    default: 'section',
  },
  ariaLabel: {
    type: String,
    default: '',
  },
  role: {
    type: String,
    default: '',
  },
  ariaLive: {
    type: String,
    default: '',
  },
  contentClass: {
    type: [String, Array, Object],
    default: '',
  },
  logoClass: {
    type: [String, Array, Object],
    default: '',
  },
  playersClass: {
    type: [String, Array, Object],
    default: '',
  },
  showLogo: {
    type: Boolean,
    default: true,
  },
  showPlayers: {
    type: Boolean,
    default: true,
  },
  tone: {
    type: String,
    default: 'default',
    validator: value => ['default', 'loading', 'warning', 'error'].includes(value),
  },
})

const slots = useSlots()
const hasCustomBody = computed(() => Boolean(slots.aside))

const toneClass = computed(() => {
  if (props.tone === 'default') {
    return ''
  }

  return `promo-guy-hero-shell--${props.tone}`
})
</script>
