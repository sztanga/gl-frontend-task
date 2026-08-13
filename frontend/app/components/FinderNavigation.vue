<template>
  <div class="mt-5 flex flex-col justify-between gap-4 @2xl:flex-row">
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-x-4"
      enter-to-class="opacity-100 translate-x-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-x-0"
      leave-to-class="opacity-0 -translate-x-4"
    >
      <BaseButton
        v-if="showBack"
        class="@2xl:w-auto"
        variant="secondary"
        @click="$emit('back')"
      >
        Back
      </BaseButton>
    </Transition>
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
