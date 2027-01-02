<template>
  <tfBanner
    :title="'New/Mode'"
    :meta="'March 2021 - Present'"
    :description="'Project description'"
    theme="default"
  >
  </tfBanner>
  <tfBanner
    :title="'iamota'"
    :meta="'February 2016 - February 2021'"
    :description="'Lead front-end team in interface development in an agile workflow; architected a reusable pattern and code library based on future-focused development practices for Wordpress; provided performance audits for ecommerce websites; regularly reviewed HTML and CSS to ensure quality.'"
    theme="secondary"
  >
  </tfBanner>
  <tfBanner :title="'Raised Eyebrow'" :meta="'April 2014 - November 2014'" theme="default">
    <p>
      Took designs and turned them into fully responsive themes for seven Wordpress and Drupal
      sites; performed cross-browser maintenance for clients that included CMS, module, and
      interface updates; worked with NPM, Bower, and Grunt to serve code.
    </p>
    <div class="content-section--grid container">
      <tfCard
        :title="'Save the Howe Sound'"
        :img-src="howesoundImg.src"
        :buttons="[
          { label: 'Visit site', type: 'link', link: 'http://www.sustainablehowesound.ca' },
        ]"
      />
      <tfCard
        :title="'Save the Salish Sea'"
        :img-src="salishseaImg.src"
        :buttons="[{ label: 'Visit site', type: 'link', link: 'http://www.salishseaaction.org' }]"
      />
      <tfCard
        :title="'The Alberta Library'"
        :img-src="talImg.src"
        :buttons="[
          { label: 'Visit site', type: 'link', link: 'http://www.thealbertalibrary.ab.ca' },
        ]"
      />
      <tfCard
        :title="'BC Transplant'"
        :img-src="bctransplantImg.src"
        :buttons="[{ label: 'Visit site', type: 'link', link: 'http://www.transplant.bc.ca' }]"
      />
      <tfCard
        :title="'Houston Trust Company'"
        :img-src="htcImg.src"
        :buttons="[{ label: 'Visit site', type: 'link', link: 'http://www.houstontrust.com' }]"
      />
    </div>
  </tfBanner>
  <tfBanner
    :title="'Asexual Visibility & Education Network'"
    :meta="'December 2006 - Present'"
    :description="'Project description'"
    :img-src="avenImg.src"
    theme="secondary"
  >
  </tfBanner>
  <tfBanner
    :title="'Noomii'"
    :meta="'February 2011 - April 2014'"
    :img-src="noomiiImg.src"
    theme="default"
  >
    <p>
      Completed two website revisions: first revision (2011) improved server loads by 90% and
      improved APDEX score from 85 to 94; second revision (2013) added fully-responsive features;
      optimized SEO, built brand identity on social media, and performed user testing.
    </p>
  </tfBanner>
  <tfBanner :title="'Take Flight'" :meta="'January 2004 - Present'" theme="primary">
    <p>
      Personal freelance company for development services. Supported a variety of small to large
      sites in their front end and user experience needs.
    </p>
    <template #media>
      <tfCard
        :title="'Explore design system'"
        :description="'Documentation and component showcase available through Storybook, with visual regression testing through Chromatic.'"
        :buttons="[{ label: 'Visit site', type: 'primary', link: 'http://www.take-flight.net' }]"
      />
    </template>
  </tfBanner>
</template>

<script setup>
import tfBanner from '@/components/patterns/banner/Banner.vue';
import tfCard from '@/components/patterns/card/Card.vue';

import howesoundImg from '@/images/sites/howesound.png';
import salishseaImg from '@/images/sites/salishsea.png';
import talImg from '@/images/sites/tal.png';
import bctransplantImg from '@/images/sites/bctransplant.png';
import htcImg from '@/images/sites/htc.png';
import avenImg from '@/images/sites/aven.png';
import noomiiImg from '@/images/sites/noomii.png';
</script>
