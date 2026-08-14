<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :width="size"
    :height="size"
    viewBox="0 0 11 11"
    fill="none"
  >
    <path
      d="M5.5 0a5.5 5.5 0 1 0 0 11 5.5 5.5 0 1 0 0-11z"
      :fill="fill"
    />
    <path
      d="M9.014 4.053 5.152 7.922a.8.8 0 0 1-.488.2H4.33a.8.8 0 0 1-.488-.2L2.024 6.096c-.108-.112-.108-.288 0-.4l.716-.716c.111-.109.289-.109.4 0l1.162 1.159c.111.109.289.109.4 0l3.185-3.191a.29.29 0 0 1 .4 0l.712.706a.29.29 0 0 1 .014.396z"
      :fill="checkFill"
    />
  </svg>
</template>

<script setup>
defineProps({
  fill: {
    type: String,
    default: 'currentColor',
  },
  checkFill: {
    type: String,
    default: 'var(--pg-color-panel)',
  },
  size: {
    type: [Number, String],
    default: 28,
  },
})
</script>
