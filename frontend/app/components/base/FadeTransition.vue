<template>
  <Transition
    :mode="mode || undefined"
    :enter-active-class="transitionClasses.enterActive"
    :enter-from-class="transitionClasses.enterFrom"
    :enter-to-class="transitionClasses.enterTo"
    :leave-active-class="transitionClasses.leaveActive"
    :leave-from-class="transitionClasses.leaveFrom"
    :leave-to-class="transitionClasses.leaveTo"
  >
    <slot />
  </Transition>
</template>

<script setup>
const props = defineProps({
  mode: {
    type: String,
    default: '',
    validator: value => ['', 'out-in', 'in-out'].includes(value),
  },
  direction: {
    type: String,
    default: 'up',
    validator: value => ['up', 'left', 'none'].includes(value),
  },
})

const directionClasses = computed(() => {
  if (props.direction === 'left') {
    return {
      enterFrom: 'opacity-0 -translate-x-4',
      enterTo: 'opacity-100 translate-x-0',
      leaveFrom: 'opacity-100 translate-x-0',
      leaveTo: 'opacity-0 -translate-x-4',
    }
  }

  if (props.direction === 'none') {
    return {
      enterFrom: 'opacity-0',
      enterTo: 'opacity-100',
      leaveFrom: 'opacity-100',
      leaveTo: 'opacity-0',
    }
  }

  return {
    enterFrom: 'opacity-0 translate-y-2',
    enterTo: 'opacity-100 translate-y-0',
    leaveFrom: 'opacity-100 translate-y-0',
    leaveTo: 'opacity-0 -translate-y-1',
  }
})

const transitionClasses = computed(() => ({
  enterActive: 'transition duration-300 ease-out',
  leaveActive: 'transition duration-200 ease-in',
  ...directionClasses.value,
}))
</script>
