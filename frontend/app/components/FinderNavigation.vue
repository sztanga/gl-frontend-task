<template>
  <div class="mt-5 flex flex-col justify-between gap-4 @md:flex-row">
    <BaseFadeTransition direction="left">
      <BaseButton
        v-if="showBack"
        class="@2xl:w-auto"
        variant="secondary"
        @click="$emit('back')"
      >
        Back
      </BaseButton>
    </BaseFadeTransition>
    <BaseButton
      class="@2xl:ml-auto @2xl:w-auto"
      @click="$emit('next')"
    >
      {{ nextLabel }}
    </BaseButton>
  </div>
</template>

<script setup>
defineProps({
  showBack: {
    type: Boolean,
    default: true,
  },
  nextLabel: {
    type: String,
    default: 'Next',
  },
})

defineEmits(['back', 'next'])
</script>
