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
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/work">Work</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </nav>
  </header>
</template>

<script>
export default {
  name: 'tf-header',
};
</script>

<script setup>
import logoImg from '@/images/logo.png';

import './_site-header.css';
</script>
