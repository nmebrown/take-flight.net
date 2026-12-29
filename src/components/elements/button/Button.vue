<template>
  <button type="button" :class="classes" @click="onClick">
    {{ label }}
  </button>
</template>

<script>
import { computed, reactive } from 'vue';

import './button.css';

export default {
  name: 'tfButton',

  props: {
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
  },

  emits: ['click'],

  setup(props, { emit }) {
    props = reactive(props);
    return {
      classes: computed(() => ({
        'button': true,
        [`button--${props.type || 'secondary'}`]: true,
        [`button--${props.size || 'medium'}`]: true,
      })),
      onClick() {
        emit('click');
      },
    };
  },
};
</script>
