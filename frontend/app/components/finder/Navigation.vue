<template>
  <div class="finder-navigation">
    <BaseButton
      aria-label="Back"
      variant="secondary"
      :disabled="!canGoBack"
      @click="emit('back')"
    >
      <span
        class="finder-navigation__icon"
        aria-hidden="true"
      >
        ←
      </span>
    </BaseButton>
    <BaseButton
      aria-label="Next"
      @click="emit('next')"
    >
      <span
        class="finder-navigation__icon"
        aria-hidden="true"
      >
        →
      </span>
    </BaseButton>
  </div>
</template>

<script setup lang="ts">
interface FinderNavigationProps {
  canGoBack: boolean;
}

defineProps<FinderNavigationProps>();

const emit = defineEmits<{
  back: [];
  next: [];
}>();
</script>
