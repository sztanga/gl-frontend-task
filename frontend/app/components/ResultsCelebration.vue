<template>
  <div class="results-celebration" aria-hidden="true">
    <span
      v-for="star in stars"
      :key="star.id"
      class="results-celebration__star"
      :style="star.style"
    >
      ★
    </span>
  </div>
</template>

<script setup>
const edgeStars = [
  { originX: '16%', originY: '0%', x: '-88px', y: '-108px', delay: 0, duration: 1080, size: 23 },
  { originX: '38%', originY: '0%', x: '-28px', y: '-132px', delay: 30, duration: 1160, size: 18 },
  { originX: '62%', originY: '0%', x: '34px', y: '-128px', delay: 60, duration: 1120, size: 25 },
  { originX: '84%', originY: '0%', x: '92px', y: '-104px', delay: 90, duration: 1200, size: 20 },
  { originX: '100%', originY: '16%', x: '120px', y: '-82px', delay: 130, duration: 1120, size: 21 },
  { originX: '100%', originY: '38%', x: '146px', y: '-22px', delay: 160, duration: 1060, size: 18 },
  { originX: '100%', originY: '62%', x: '144px', y: '34px', delay: 190, duration: 1200, size: 25 },
  { originX: '100%', originY: '84%', x: '116px', y: '92px', delay: 220, duration: 1140, size: 23 },
  { originX: '84%', originY: '100%', x: '90px', y: '114px', delay: 260, duration: 1180, size: 18 },
  { originX: '62%', originY: '100%', x: '32px', y: '142px', delay: 290, duration: 1100, size: 21 },
  { originX: '38%', originY: '100%', x: '-36px', y: '138px', delay: 320, duration: 1160, size: 20 },
  { originX: '16%', originY: '100%', x: '-94px', y: '108px', delay: 350, duration: 1220, size: 25 },
  { originX: '0%', originY: '84%', x: '-118px', y: '84px', delay: 390, duration: 1120, size: 16 },
  { originX: '0%', originY: '62%', x: '-144px', y: '28px', delay: 420, duration: 1180, size: 20 },
  { originX: '0%', originY: '38%', x: '-142px', y: '-34px', delay: 450, duration: 1100, size: 18 },
  { originX: '0%', originY: '16%', x: '-114px', y: '-92px', delay: 480, duration: 1200, size: 23 },
  { originX: '27%', originY: '0%', x: '-58px', y: '-150px', delay: 540, duration: 1120, size: 18 },
  { originX: '100%', originY: '50%', x: '172px', y: '0px', delay: 580, duration: 1080, size: 21 },
  { originX: '73%', originY: '100%', x: '62px', y: '150px', delay: 620, duration: 1140, size: 18 },
  { originX: '0%', originY: '50%', x: '-172px', y: '0px', delay: 660, duration: 1080, size: 21 },
]

const stars = edgeStars.map((star, index) => ({
  id: index,
  style: {
    '--star-origin-x': star.originX,
    '--star-origin-y': star.originY,
    '--star-x': star.x,
    '--star-y': star.y,
    '--star-delay': `${star.delay}ms`,
    '--star-duration': `${star.duration}ms`,
    '--star-size': `${star.size}px`,
  },
}))
</script>

<style scoped>
.results-celebration {
  position: absolute;
  inset: 0;
  z-index: 2;
  overflow: visible;
  pointer-events: none;
}

.results-celebration__star {
  position: absolute;
  top: var(--star-origin-y);
  left: var(--star-origin-x);
  color: var(--pg-color-yellow);
  font-size: var(--star-size);
  line-height: 1;
  opacity: 0;
  text-shadow: var(--pg-shadow-gold-star);
  transform: translate3d(-50%, -50%, 0) rotate(0deg) scale(0.2);
  animation: results-star-burst var(--star-duration) cubic-bezier(0.16, 1, 0.3, 1) var(--star-delay) both;
}

@keyframes results-star-burst {
  0% {
    opacity: 0;
    transform: translate3d(-50%, -50%, 0) rotate(-18deg) scale(0.2);
  }

  12% {
    opacity: 1;
    transform: translate3d(-50%, -50%, 0) rotate(8deg) scale(1.18);
  }

  62% {
    opacity: 0.95;
  }

  100% {
    opacity: 0;
    transform: translate3d(calc(-50% + var(--star-x)), calc(-50% + var(--star-y)), 0) rotate(190deg) scale(0.82);
  }
}

@media (prefers-reduced-motion: reduce) {
  .results-celebration {
    display: none;
  }
}

@media (max-width: 767px) {
  .results-celebration {
    display: none;
  }
}
</style>
