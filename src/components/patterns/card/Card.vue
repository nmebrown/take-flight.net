<template>
  <section :class="['card', classes]">
    <img v-if="imgSrc" :src="imgSrc" class="card__image" />
    <tfHeading v-if="title" :label="title" :heading-type="'h3'" class="card__title" />
    <p v-if="meta" class="card__meta">{{ meta }}</p>
    <div class="card__content">
      <slot>
        {{ description }}
      </slot>
    </div>
    <div v-if="buttons" class="button-group card__buttons">
      <tfButton
        v-for="button in buttons"
        :key="button.key"
        :label="button.label"
        :link="button.link"
        :type="button.type"
      />
    </div>
  </section>
</template>

<script>
export default {
  name: 'tf-card',
};
</script>

<script setup>
import { computed } from 'vue';

import tfButton from '@/components/elements/button/Button.vue';
import tfHeading from '@/components/elements/heading/Heading.vue';

import './_card.css';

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
  imgSrc: {
    type: String,
  },
  buttons: {
    type: Array,
    default: () => [],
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
  [`card--${props.theme || 'default'}`]: true,
}));
</script>
