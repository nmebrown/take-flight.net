<template>
  <section :class="['banner', classes]">
    <Heading v-if="title" :label="title" :heading-type="'h2'" class="banner__title" />
    <p v-if="meta" class="banner__meta">{{ meta }}</p>
    <div class="banner__content">
      <slot>
        {{ description }}
      </slot>
    </div>
  </section>
</template>

<script>
export default {
  name: 'tf-banner',
};
</script>

<script setup>
import { computed } from 'vue';

import Heading from '@/components/elements/heading/Heading.vue';

import './_banner.css';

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
  theme: {
    type: String,
    default: 'default',
    validator: function (value) {
      return ['default', 'primary', 'secondary'].indexOf(value) !== -1;
    },
  },
});

const classes = computed(() => ({
  [`banner--${props.theme || 'default'}`]: true,
}));
</script>
