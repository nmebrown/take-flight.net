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

<script setup>
import logoImg from '@/images/logo.png';
</script>

<style>
.header {
  background-color: var(--color-bg);
  padding: 0.6em var(--gap-l);
  width: 100%;
}

.nav {
  display: flex;
  justify-content: center;
  margin: 0 auto;
  position: relative;
}

.logo {
  box-shadow: 0 3px 5px rgba(0, 0, 0, 0.3);
  border-radius: 50%;
  display: block;
  height: auto;
  width: 78px;
  position: absolute;
  top: -8px;
}

.main-menu {
  display: flex;
  grid-gap: var(--gap-m);
  list-style: none;
  margin: 0;
  margin-left: auto;
  padding: 0;
}

.main-menu a {
  color: var(--color-bg-inverse);
  font-weight: 600;
  text-decoration: none;
  text-transform: uppercase;

  background: var(--color-bg);
  border: 0;
  display: block;
  margin: 0;
  padding: 0.5em var(--gap-m);
  transition: all ease 0.2s;
}

.main-menu a:hover {
  background-color: var(--white);
  border: 0;
}
</style>
