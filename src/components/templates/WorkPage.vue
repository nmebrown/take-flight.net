<template>
  <section class="content-section container">
    <div class="showcase">
      <div class="card featured howesound">
        <a href="http://www.sustainablehowesound.ca" target="_blank">
          <h4>Save the Howe Sound</h4>
        </a>
      </div>
      <div class="card htc">
        <a href="http://www.houstontrust.com" target="_blank">
          <h4>Houston Trust Company</h4>
        </a>
      </div>
      <div class="card salishsea">
        <a href="http://www.salishseaaction.org" target="_blank">
          <h4>Save the Salish Sea</h4>
        </a>
      </div>
      <div class="card tal">
        <a href="http://www.thealbertalibrary.ab.ca" target="_blank">
          <h4>The Alberta Library</h4>
        </a>
      </div>
      <div class="card bctransplant">
        <a href="http://www.transplant.bc.ca" target="_blank">
          <h4>BC Transplant</h4>
        </a>
      </div>
      <div class="card tf">
        <a href="http://www.take-flight.net" target="_blank">
          <h4>Take Flight</h4>
        </a>
      </div>
      <div class="card featured noomii">
        <a href="http://www.noomii.com" target="_blank"><h4>Noomii.com</h4></a>
      </div>
      <div class="card aven">
        <a href="http://www.asexuality.org" target="_blank">
          <h4>Asexual Visibility & Education Network</h4>
        </a>
      </div>
    </div>
  </section>
</template>

<style>
.showcase {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-gap: var(--gap-l);
  margin: 0;
  margin-bottom: var(--gap-l);
}

.card {
  aspect-ratio: 16 / 9;
  background-color: var(--color-bg-contrast);
  cursor: pointer;
  margin: 0;
  position: relative;
  width: 100%;

  h4 {
    background: var(--color-bg-contrast);
    color: var(--color-secondary);
    margin: 0;
    padding: var(--gap-s) var(--gap-m);
    position: absolute;
    bottom: 0;
    width: 100%;
    transition: background 0.5s;
  }

  &:hover h4 {
    background: var(--white);
  }

  &.featured {
    grid-column: span 2;
    grid-row: span 2;
    height: 100%;
  }
  &.aven {
    background: url('@/images/sites/aven.png') no-repeat;
    background-size: cover;
  }
  &.bctransplant {
    background: url('@/images/sites/bctransplant.png') no-repeat;
    background-size: cover;
  }
  &.howesound {
    background: url('@/images/sites/howesound.png') no-repeat;
    background-size: cover;
  }
  &.htc {
    background: url('@/images/sites/htc.png') no-repeat;
    background-size: cover;
  }
  &.noomii {
    background: url('@/images/sites/noomii.png') no-repeat;
    background-size: cover;
  }
  &.salishsea {
    background: url('@/images/sites/salishsea.png') no-repeat;
    background-size: cover;
  }
  &.tal {
    background: url('@/images/sites/tal.png') no-repeat;
    background-size: cover;
  }
  &.tf {
    background: url('@/images/sites/tf.png') no-repeat;
    background-size: cover;
  }
}
</style>
