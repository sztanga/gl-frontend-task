<template>
    <div class="flex min-h-[350px] flex-col items-center justify-center gap-4 px-4 text-center">
        <i class="pi pi-times-circle text-5xl text-red-500"></i>
        <h2 class="text-xl font-bold">Something went wrong</h2>
        <p class="text-surface-500 break-words">{{ error.message }}</p>
        <Button label="Try again" @click="handleClick" />
    </div>
</template>

<script setup>
    const emits = defineEmits(['refreshData'])

    const props = defineProps({
        error: {
            required: true, 
            type: {},
            default: {}
        }
    })

    function handleClick() {
        emit('refreshData')
    }
</script>