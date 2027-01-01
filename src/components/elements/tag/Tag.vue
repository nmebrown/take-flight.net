<template>
  <span :class="['tag', classes]">
    <slot>
      {{ label }}
    </slot>
  </span>
</template>

<script>
export default {
  name: 'tf-tag',
};
</script>

<script setup>
import { computed } from 'vue';

import './_tag.css';

const props = defineProps({
  label: {
    type: String,
  },
  theme: {
    type: String,
    default: 'default',
    validator: function (value) {
      return ['default', 'primary', 'secondary'].indexOf(value) !== -1;
    },
  },
  size: {
    type: String,
    default: 'medium',
    validator: function (value) {
      return ['small', 'medium', 'large'].indexOf(value) !== -1;
    },
  },
});

const classes = computed(() => ({
  [`tag--${props.theme || 'default'}`]: true,
  [`tag--${props.size || 'medium'}`]: true,
}));
</script>
