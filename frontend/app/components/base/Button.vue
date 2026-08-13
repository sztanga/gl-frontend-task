<template>
  <button
    class="grid min-h-12 min-w-36 cursor-pointer place-items-center rounded-pg border-0 px-5 font-black disabled:cursor-not-allowed disabled:opacity-45"
    :class="[variantClass, 'transition-all', block ? 'w-full' : 'w-auto']"
    :type="type"
  >
    <slot />
  </button>
</template>

<script setup>
const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: value => ['primary', 'secondary', 'outline-secondary'].includes(value),
  },
  type: {
    type: String,
    default: 'button',
    validator: value => ['button', 'submit', 'reset'].includes(value),
  },
  block: {
    type: Boolean,
    default: true,
  },
})

const variantClass = computed(() => {
  if (props.variant === 'secondary') {
    return 'bg-pg-secondary text-pg-ink hover:bg-pg-secondary-hover'
  }

  if (props.variant === 'outline-secondary') {
    return 'border border-pg-ink bg-transparent text-pg-ink hover:bg-pg-ink hover:text-pg-panel'
  }

  return 'bg-pg-yellow text-pg-ink hover:bg-pg-yellow-hover'
})
</script>
