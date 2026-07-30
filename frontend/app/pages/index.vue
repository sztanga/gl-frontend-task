<template>
  <main class="page" aria-labelledby="page-title">
    <section class="page-content">
      <h1 id="page-title">
        Build the
        <span>casino finder.</span>
      </h1>
      <p>
        Read <code>ASSESSMENT.md</code> and replace this page with your solution.
      </p>

      <Button size="large" :pt="{ root: { class: 'mt-4 search-btn' } }">
        <Search />
        <NuxtLink to="/search">Casino Search</NuxtLink>
      </Button>
    </section>
  </main>
</template>

<script setup>
  import Search from '@primeicons/vue/search'
</script>