<template>
  <section class="page-header container">
    <h1>{{ title }}</h1>
    <p class="meta">{{ meta }}</p>
    <p class="description">{{ description }}</p>
  </section>
  <slot />
</template>

<script setup>
// eslint-disable-next-line no-unused-vars
const props = defineProps({
  title: {
    type: String,
  },
  description: {
    type: String,
  },
  meta: {
    type: String,
  },
});
</script>
