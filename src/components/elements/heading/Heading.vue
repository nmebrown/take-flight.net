<template>
  <component :is="headingElement" :class="headingType">
    <slot>{{ label }}</slot>
  </component>
</template>

<script>
export default {
  name: 'tf-heading',
};
</script>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  label: {
    type: String,
  },
  headingType: {
    type: String,
    default: 'h4',
    validator: function (value) {
      return ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].indexOf(value) !== -1;
    },
  },
  isSemantic: {
    type: Boolean,
    default: true,
  },
});

const headingElement = computed(() => {
  if (props.isSemantic) {
    return props.headingType;
  } else {
    return 'p';
  }
});
</script>
