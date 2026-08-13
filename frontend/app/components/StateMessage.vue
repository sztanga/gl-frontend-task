<template>
  <section
    class="@container grid min-h-96 place-items-center rounded-pg border border-pg-border bg-pg-panel text-center shadow-panel"
    :class="toneClass"
    role="status"
  >
    <div class="p-7 @3xl:p-14">
      <p class="mb-2 text-xs font-black uppercase text-pg-yellow-dark">
        {{ eyebrow }}
      </p>
      <h2 class="font-heading m-0 max-w-2xl text-4xl leading-none @md:text-5xl @3xl:text-6xl">
        {{ title }}
      </h2>
      <p class="mx-auto mt-3 max-w-xl leading-relaxed text-pg-muted">
        {{ message }}
      </p>
      <BaseButton
        v-if="actionLabel"
        class="mt-5"
        :block="false"
        @click="$emit('action')"
      >
        {{ actionLabel }}
      </BaseButton>
    </div>
  </section>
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

const toneClass = computed(() => {
  if (props.tone === 'error') {
    return 'border-pg-error-border'
  }

  if (props.tone === 'warning') {
    return 'border-pg-warning-border'
  }

  return ''
})
</script>
