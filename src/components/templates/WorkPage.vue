<template>
  <tfBanner :title="'New/Mode'" :meta="'Meta'" :description="'Project description'" theme="default">
  </tfBanner>
  <tfBanner :title="'iamota'" :meta="'Meta'" :description="'Project description'" theme="secondary">
  </tfBanner>
  <tfBanner
    :title="'Raised Eyebrow'"
    :meta="'Meta'"
    :description="'Project description'"
    theme="default"
  >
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
    :title="'Take Flight'"
    :meta="'Meta'"
    :description="'Project description'"
    theme="primary"
  >
    <div class="content-section--grid container">
      <tfCard
        :title="'Take Flight'"
        :img-src="tfImg.src"
        :buttons="[{ label: 'Visit site', type: 'link', link: 'http://www.take-flight.net' }]"
      />
    </div>
  </tfBanner>
  <tfBanner
    :title="'Asexual Visibility & Education Network'"
    :meta="'Meta'"
    :description="'Project description'"
    theme="secondary"
  >
    <div class="content-section--grid container">
      <tfCard
        :title="'AVEN'"
        :img-src="avenImg.src"
        :buttons="[{ label: 'Visit site', type: 'link', link: 'http://www.asexuality.org' }]"
      />
    </div>
  </tfBanner>
  <tfBanner :title="'Noomii'" :meta="'Meta'" :description="'Project description'" theme="default">
    <div class="content-section--grid container">
      <tfCard
        :title="'Noomii.com'"
        :img-src="noomiiImg.src"
        :buttons="[{ label: 'Visit site', type: 'link', link: 'http://www.noomii.com' }]"
      />
    </div>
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
import tfImg from '@/images/sites/tf.png';
</script>
