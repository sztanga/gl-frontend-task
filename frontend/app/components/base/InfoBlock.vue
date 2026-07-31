<template>
  <div :class="['info-block', `info-block--emphasize-${emphasis}`]">
    <p
      v-if="smallText"
      class="info-block__small-text"
    >
      {{ smallText }}
    </p>
    <p class="info-block__title">
      {{ title }}
    </p>
    <p
      v-if="subtitle"
      class="info-block__subtitle"
    >
      {{ subtitle }}
    </p>
  </div>
</template>

<script setup lang="ts">
type InfoBlockEmphasis = "subtitle" | "title";

interface InfoBlockProps {
  emphasis?: InfoBlockEmphasis;
  smallText?: string;
  subtitle?: string;
  title: string;
}

const {
  emphasis = "title",
  smallText,
  subtitle,
  title,
} = defineProps<InfoBlockProps>();
</script>
