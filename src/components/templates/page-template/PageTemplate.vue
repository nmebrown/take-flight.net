<template>
  <section class="content-section page-header">
    <tfBirds class="flying-birds" />
    <h1>{{ title }}</h1>
    <p class="meta">{{ meta }}</p>
    <p class="description">{{ description }}</p>
  </section>
  <slot />
</template>

<script setup>
import { ref } from 'vue';

import FlyingBirds from '@/images/flying-birds.svg?component';

const tfBirds = ref(FlyingBirds);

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

<style>
.page-header {
  position: relative;
}

.flying-birds {
  color: var(--color-text-contrast);
  position: absolute;
  right: var(--site-gutter);
  top: 28px;
  width: 140px;
}

@media (min-width: 1024px) {
  .flying-birds {
    right: calc(var(--site-gutter) * 2);
    top: var(--site-gutter);
    width: 160px;
  }
}
</style>
