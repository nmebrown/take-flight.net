<template>
  <button type="button" :class="['button', classes]" @click="onClick">
    <slot>{{ label }}</slot>
  </button>
</template>

<script>
export default {
  name: 'tf-button',
};
</script>

<script setup>
import { computed } from 'vue';

import './_button.css';

const props = defineProps({
  label: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    validator: function (value) {
      return ['primary', 'secondary', 'link'].indexOf(value) !== -1;
    },
  },
  size: {
    type: String,
    validator: function (value) {
      return ['small', 'medium', 'large'].indexOf(value) !== -1;
    },
  },
});

const emit = defineEmits(['click']);

const classes = computed(() => ({
  [`button--${props.type || 'secondary'}`]: true,
  [`button--${props.size || 'medium'}`]: true,
}));

const onClick = () => {
  emit('click');
};
</script>
