<template>
  <div class="theme-switcher">
    <tfButton type="default" size="small" class="theme-switcher__toggle" @click="openDropdown">
      <span>{{ currentTheme }}</span>
    </tfButton>
    <div :class="['theme-switcher__dropdown', isOpen ? 'is-open' : '']">
      <ul class="theme-switcher__list">
        <li v-for="(theme, index) in themes" :key="index">
          <a href="#" @click.prevent="setTheme(theme.label, theme.id)">
            {{ theme.label }}
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'tf-theme-switcher',
};
</script>

<script setup>
import { ref } from 'vue';

import tfButton from '@/components/elements/button/Button.vue';

import './_theme-switcher.css';

const emit = defineEmits(['click']);

const themes = ref([
  { label: 'kestrel' },
  { label: 'bluebird' },
  { label: 'goldfinch' },
  { label: 'cardinal' },
]);

// Theme dropdown toggle
var isOpen = false;

const openDropdown = () => {
  isOpen = !isOpen;
  console.log('Dropdown toggled', isOpen);
};

// Update current theme with selection
var currentTheme = 'kestrel';

const setTheme = () => {
  emit('click');
  console.log('Setting theme');
  // this.theme.label = currentTheme;
  console.log('Setting theme', currentTheme);
};
</script>
