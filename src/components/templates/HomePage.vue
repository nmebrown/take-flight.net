<template>
  <tfBanner theme="primary">
    <h1 class="banner__title">Welcome, <a>kestrel</a></h1>
    <p>Portfolio & design system showcase for Cole Brown</p>
  </tfBanner>

  <tfBanner :title="'A living design system for Take Flight'" theme="default" />

  <tfBanner :title="'About Cole'" theme="secondary">
    <p>
      I have over 15 years of web design experience and am always looking for new opportunities to
      expand my skills. I specialize in creating custom Drupal and Wordpress themes for non-profit
      and community support organizations. I've worked for a variety of companies and design firms
      over the years, including
      <a href="http://www.autodesk.com/" target="_blank">Autodesk</a>, the
      <a href="http://www.ubc.ca" target="_blank">University of British Columbia</a>, and most
      recently,
      <a href="http://www.raisedeyebrow.com" target="_blank">Raised Eyebrow Web Studio</a>, a local
      Vancouver development house.
    </p>
    <tfButton :label="'Read more'" :link="'/about'" type="primary" />
  </tfBanner>
</template>

<script setup>
import tfButton from '@/components/elements/button/Button.vue';
import tfBanner from '@/components/patterns/banner/Banner.vue';
</script>
