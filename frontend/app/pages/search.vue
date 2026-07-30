<template>
    <main class="page search" aria-labelledby="page-title">
        <section class="page-content py-6 md:py-10">
            <div class="mx-auto flex justify-center px-4 sm:px-6 lg:px-8">
                <Panel class="w-full max-w-5xl" :pt="{ root: { class: 'search-panel' } }">
                    <!-- LOADING -->
                    <Loader v-if="pending" />
                    <!-- ERROR -->
                    <Error v-else-if="error" :error="error" @refreshData="refresh()" />
                    <!-- EMPTY -->
                    <Empty v-else-if="!hasQuestions || !hasCasinos" />
                    <!-- STEPPER -->
                    <div v-else-if="!showResults">
                        <Stepper v-model:value="activeStep" linear class="w-full min-w-0" :pt="{ root: { class: 'stepper' } }">
                            <!-- STEPS -->
                            <StepList class="overflow-x-auto">
                                <Step v-for="(question, index) in assessment.questions" :key="question.id" :value="index + 1">
                                    <!-- Mobile -->
                                    <!--<span class="md:hidden">
                                        {{ index + 1 }}
                                    </span>-->
                                    <!-- Desktop -->
                                    <span class="hidden md:inline capitalize">{{ question.id }}</span>
                                </Step>
                            </StepList>
                            <!-- PANELS -->
                            <StepPanels>
                                <StepPanel
                                    v-for="(question, index) in assessment.questions"
                                    :key="question.id"
                                    :value="index + 1"
                                    v-slot="{ activateCallback }"
                                    :pt="{ root: { class: 'stepper-panel' } }"
                                >
                                    <div class="flex flex-col min-h-[24rem]">
                                        <div class="flex flex-1 flex-col items-center justify-center gap-6 rounded bg-surface-50 p-4 md:gap-8 md:p-8 dark:bg-surface-950">
                                            <!-- QUESTION -->
                                            <h2 class="text-center text-xl font-semibold sm:text-2xl lg:text-3xl">{{ question.title }}</h2>
                                            <!-- OPTIONS -->
                                            <div class="w-full">
                                                <span class="block text-base font-medium md:text-lg">Choose an option:</span>
                                                <div class="mt-6 flex flex-col gap-3 md:flex-row">
                                                    <label
                                                        v-for="(value, optionIndex) in question.options"
                                                        :key="value.id"
                                                        :for="`option-${question.id}-${optionIndex}`"
                                                        class="flex w-full cursor-pointer items-start gap-3 rounded-xl border border-surface p-4 transition-colors hover:bg-surface-100 dark:hover:bg-surface-800"
                                                    >
                                                        <div class="flex flex-1 flex-col gap-2">
                                                            <span class="font-medium capitalize break-words">{{ value.id }}</span>
                                                            <span class="text-sm text-surface-500">{{ value.label }}</span>
                                                        </div>
                                                        <RadioButton
                                                            :modelValue="answers[question.id]"
                                                            @update:modelValue="selectAnswer(question.id, $event)"
                                                            :inputId="`option-${question.id}-${optionIndex}`"
                                                            name="option"
                                                            :value="value.id"
                                                        />
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <!-- NAVIGATION -->
                                    <div class="flex flex-col-reverse gap-3 pt-6 sm:flex-row sm:justify-between">
                                        <Button
                                            v-if="index > 0"
                                            class="w-full sm:w-auto"
                                            @click="activateCallback(index)"
                                        >
                                            <ArrowLeft />
                                            <span class="ml-2">Back</span>
                                        </Button>
                                        <div v-else class="hidden sm:block"></div>
                                        <Button
                                            class="w-full sm:w-auto"
                                            :disabled="!answers[question.id]"
                                            @click="
                                                index === assessment.questions.length - 1
                                                    ? finishAssessment()
                                                    : activateCallback(index + 2)
                                            "
                                        >
                                            {{
                                                index === assessment.questions.length - 1
                                                    ? 'Show results'
                                                    : 'Next'
                                            }}

                                            <ArrowRight class="ml-2" />
                                        </Button>
                                    </div>
                                </StepPanel>
                            </StepPanels>
                        </Stepper>
                    </div>
                    <!-- RESULTS -->
                    <div v-else>
                        <CasinoCard :casinos="recommendedCasinos" :answers="answers" />
                    </div>
                </Panel>
            </div>
        </section>
    </main>
</template>

<script setup>
    import ArrowLeft from '@primeicons/vue/arrow-left'
    import ArrowRight from '@primeicons/vue/arrow-right'
    import CasinoCard from '@/components/CasinoCard.vue'
    import Loader from '@/components/Loader.vue'
    import Empty from '@/components/Empty.vue'
    import Error from '@/components/Error.vue'

    const {
        data: assessment,
        pending,
        error,
        refresh
    } = await useAsyncData('assessment', () => $fetch('/api/assessment'))

    const activeStep = ref(1)
    const answers = ref({})
    const showResults = ref(false)

    const hasQuestions = computed(() => {
        return (
            assessment.value &&
            Array.isArray(assessment.value.questions) &&
            assessment.value.questions.length > 0
        )
    })

    const hasCasinos = computed(() => {
        return (
            assessment.value &&
            Array.isArray(assessment.value.casinos) &&
            assessment.value.casinos.length > 0
        )
    })

    function selectAnswer(questionId, optionId) {
        answers.value[questionId] = optionId
    }

    function finishAssessment() {
        showResults.value = true
    }

    const recommendedCasinos = computed(() => {
        if (!assessment.value?.casinos) return []

        const userAnswers = Object.values(answers.value)

        return assessment.value.casinos
            .map(casino => {
                const matchedAnswers = casino.matchingAnswers.filter(answer =>
                    userAnswers.includes(answer)
                )

                return {
                    ...casino,
                    score: matchedAnswers.length
                }
            })
            .filter(casino => casino.score > 0)
            .sort((a,b) => b.score - a.score)
    })
</script>