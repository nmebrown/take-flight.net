<template>
  <header class="header">
    <nav class="nav">
      <a href="/">
        <img
          :src="logoImg.src"
          alt="A logomark with lowercase T and F characters crossed with an orange feather"
          class="logo"
        />
      </a>

      <ul class="main-menu">
        <li><a href="/about" class="button">About</a></li>
        <li><a href="/work" class="button">Work</a></li>
        <li><a href="#contact" class="button">Contact</a></li>
      </ul>

      <ThemeSwitcher />
    </nav>
  </header>
</template>

<script>
export default {
  name: 'tf-header',
};
</script>

<script setup>
import ThemeSwitcher from '@/components/patterns/theme-switcher/ThemeSwitcher.vue';

import logoImg from '@/images/logo.png';

import './_site-header.css';
</script>
