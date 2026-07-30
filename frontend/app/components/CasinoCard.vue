<template>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-3">
        <div v-for="casino in casinos" :key="casino.id" class="casino-card">
            <h2 class="title">
                <div class="score">
                    <StarFill color="gold" :size="12" />
                    <div>
                        <span>{{ casino.score }}</span> / {{ Object.keys(answers).length }}    
                    </div>
                </div>
                {{ casino.name }}
            </h2>
            <div class="flex gap-1 info">
                <div>
                    <h3>Slot Games</h3>
                    <span>987</span>
                </div>
                <div>
                    <h3>Packages</h3>
                    <span>Yes</span>
                </div>
                <div>
                    <h3>VIP</h3>
                    <span>Yes</span>
                </div>
            </div>
            <div class="review">
                <h3>{{ casino.name }} review</h3>
                <span>
                    <ul class="">
                        <li v-for="feature in casino.features" :key="feature">
                            <Dot size="14" /> {{ feature }}
                        </li>
                    </ul>
                </span>
            </div>
            <div class="copy">
                <span>{{ casino.name.slice(0, 4) }}123</span>
                <Copy size="20" color="#c29034" />
            </div>
            <Button as="a" :href="casino.bonus.ctaUrl" rel="noopener" size="large" fluid :pt="{ root: { class: 'cta' }}">
                {{ casino.bonus.ctaLabel }}
            </Button>
        </div>
    </div>
</template>

<script setup>
    import StarFill from '@primeicons/vue/star-fill'
    import Copy from '@primeicons/vue/copy'
    import Dot from '@primeicons/vue/dot'

    const props = defineProps({
        casinos: {
            required: true,
            type: Array,
            default: () => []
        },
        answers: {
            required: true,
            default: {}
        }
    })
</script>