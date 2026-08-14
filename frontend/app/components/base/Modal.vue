<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="open"
        class="base-modal__backdrop fixed inset-0 z-50 grid place-items-center bg-pg-ink/75"
        @click.self="handleBackdropClick"
      >
        <div
          ref="dialogRef"
          :class="[
            'base-modal__dialog relative w-full overflow-y-auto rounded-pg bg-pg-panel shadow-panel outline-none',
            panelClass,
          ]"
          role="dialog"
          aria-modal="true"
          :aria-label="ariaLabel"
          tabindex="-1"
        >
          <BaseButton
            v-if="showCloseButton"
            class="absolute right-3 top-3 z-30 aspect-square"
            variant="ghost"
            size="icon"
            :block="false"
            :aria-label="closeLabel"
            @click="emit('close')"
          >
            <span aria-hidden="true">&times;</span>
          </BaseButton>
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
const props = defineProps({
  open: {
    type: Boolean,
    required: true,
  },
  ariaLabel: {
    type: String,
    required: true,
  },
  closeOnBackdrop: {
    type: Boolean,
    default: false,
  },
  closeOnEscape: {
    type: Boolean,
    default: false,
  },
  showCloseButton: {
    type: Boolean,
    default: true,
  },
  closeLabel: {
    type: String,
    default: 'Close modal',
  },
  panelClass: {
    type: [String, Array, Object],
    default: '',
  },
})

const emit = defineEmits(['close'])
const dialogRef = ref(null)
let previouslyFocusedElement = null
let previousBodyOverflow = ''
let modalActive = false

function canUseDocument() {
  return typeof document !== 'undefined'
}

watch(() => props.open, async (isOpen) => {
  if (isOpen) {
    await activateModal()
    return
  }

  deactivateModal()
}, { flush: 'post' })

onBeforeUnmount(() => {
  deactivateModal()
})

async function activateModal() {
  if (!canUseDocument()) {
    return
  }

  previouslyFocusedElement = document.activeElement
  previousBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  document.addEventListener('keydown', handleDocumentKeydown)
  modalActive = true

  await nextTick()
  dialogRef.value?.focus()
}

function deactivateModal() {
  if (!canUseDocument() || !modalActive) {
    return
  }

  document.removeEventListener('keydown', handleDocumentKeydown)
  document.body.style.overflow = previousBodyOverflow
  modalActive = false

  if (typeof previouslyFocusedElement?.focus === 'function') {
    previouslyFocusedElement.focus()
  }

  previouslyFocusedElement = null
}

function handleBackdropClick() {
  if (props.closeOnBackdrop) {
    emit('close')
  }
}

function handleDocumentKeydown(event) {
  if (event.key === 'Escape' && props.closeOnEscape) {
    emit('close')
  }
}
</script>

<style scoped>
.base-modal__backdrop {
  padding: 20px;
  backdrop-filter: blur(8px);
}

.base-modal__dialog {
  max-width: min(1120px, calc(100vw - 40px));
  max-height: calc(100svh - 40px);
}
</style>
