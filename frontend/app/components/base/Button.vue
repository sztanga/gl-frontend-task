<template>
  <button
    :class="['button', `button--${variant}`]"
    :type="type"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
type ButtonType = "button" | "reset" | "submit";
type ButtonVariant = "primary" | "secondary";

interface ButtonProps {
  type?: ButtonType;
  variant?: ButtonVariant;
}

const {
  type = "button",
  variant = "primary",
} = defineProps<ButtonProps>();
</script>
