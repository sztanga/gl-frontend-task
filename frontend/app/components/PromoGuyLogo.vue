<template>
  <img
    class="h-auto"
    src="/images/promoguy/promoguy-logo.svg"
    :alt="alt"
  >
</template>

<script setup>
defineProps({
  alt: {
    type: String,
    default: 'PromoGuy',
  },
})
</script>
