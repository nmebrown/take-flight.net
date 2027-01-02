<template>
  <tfBanner theme="primary" class="banner--hero">
    <h1 class="banner__title">Welcome, <a>kestrel</a></h1>
    <div class="content-section">Portfolio & design system showcase for Cole Brown</div>
  </tfBanner>

  <tfBanner :title="'A living design system for Take Flight'" theme="default">
    <div class="content-section--grid">
      <tfCard
        :title="'Built in Vue and CSS'"
        :description="'Web basics rock and frameworks are out'"
      />
      <tfCard
        :title="'Content through Astro'"
        :description="'Static sites are the best, but I can integrate with Drupal, Wordpress, Shopify, and more'"
      />
      <tfCard
        :title="'Components on Storybook'"
        :description="'Maintenance and reuse are always cool'"
      />
    </div>
  </tfBanner>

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

  <a name="contact" />
  <tfBanner :title="'Contact'" theme="default">
    <div class="content-section--grid">
      <tfBanner style="padding: 0; grid-column: span 2">
        <p>
          Looking for an experienced front-end developer to join your team on a full-time or
          contract basis? I'm always interested in hearing about new opportunities. Give me a shout!
        </p>
      </tfBanner>
      <tfCard :title="'Find me online'">
        <ul>
          <li><a href="tf-resume-2015.pdf" class="button button--link">Resume</a></li>
          <li><a href="mailto:nmebrown@gmail.com" class="button button--link">Email</a></li>
          <li><a href="http://www.twitter.com/nmebrown" class="button button--link">Twitter</a></li>
        </ul>
      </tfCard>
    </div>
  </tfBanner>
</template>

<script setup>
import tfButton from '@/components/elements/button/Button.vue';
import tfBanner from '@/components/patterns/banner/Banner.vue';
import tfCard from '@/components/patterns/card/Card.vue';
</script>
