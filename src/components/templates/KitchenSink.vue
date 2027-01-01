<template>
  <section class="content-section">
    <h1>Heading 1, a page title or largest heading</h1>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

    <h2>Heading 2, a section title or large heading</h2>
    <p>Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.</p>

    <h3>Heading 3, a card title or medium heading</h3>
    <p>
      Aenean scelerisque, ligula at fermentum luctus, nisi nulla porta eros, quis laoreet augue nibh
      sed felis.
    </p>

    <h4>Heading 4, a sidebar title or medium heading</h4>
    <p>Pellentesque vitae nisi quam. Donec convallis aliquam consectetur.</p>

    <h5>Heading 5, a content title or small heading</h5>
    <p>Mauris imperdiet sem a turpis malesuada, eget pharetra ligula consequat.</p>

    <h6>Heading 6, a content aside title or smallest heading</h6>
    <p>Ut viverra turpis quis ante molestie, quis eleifend quam fringilla.</p>

    <hr />

    <h5>Paragraphs</h5>

    <p class="lead">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla faucibus ex sit amet turpis
      faucibus consequat. <strong>Vivamus eget risus in lacus</strong> efficitur ultricies nec id
      mi. <em>Lorem ipsum dolor sit amet,</em> consectetur adipiscing elit. Quisque vehicula eros
      quis efficitur ultrices. Duis congue, <code>ante sed pulvinar dictum</code>, sem nunc molestie
      tortor, id condimentum urna nisi non nulla. Nunc volutpat, nulla vitae lacinia porttitor,
      <a href="#">nibh lacus mollis nulla</a>, sed dapibus quam neque quis libero.
    </p>

    <p>
      <strong>Pellentesque habitant morbi tristique</strong> senectus et netus et malesuada fames ac
      turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante.
      Donec eu libero sit amet quam egestas semper. <em>Aenean ultricies mi vitae est.</em> Mauris
      placerat eleifend leo. Quisque sit amet est et sapien ullamcorper pharetra. Vestibulum erat
      wisi, condimentum sed, <code>commodo vitae</code>, ornare sit amet, wisi. Aenean fermentum,
      elit eget tincidunt condimentum, eros ipsum rutrum orci, sagittis tempus lacus enim ac dui.
      <a href="#">Donec non enim</a> in turpis pulvinar facilisis. Ut felis.
    </p>

    <hr />

    <h5>Ordered List</h5>

    <ol>
      <li>Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</li>
      <li>Aliquam tincidunt mauris eu risus.</li>
      <li>
        Donec eleifend, libero at sagittis mollis, tellus est malesuada tellus, at luctus turpis
        elit sit amet quam.
      </li>
    </ol>

    <h5>Unordered List</h5>

    <ul>
      <li>Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</li>
      <li>
        Vivamus magna.
        <ul>
          <li>Cras in mi at felis aliquet congue.</li>
          <li>Ut a est eget ligula molestie gravida.</li>
        </ul>
      </li>
      <li>
        Donec eleifend, libero at sagittis mollis, tellus est malesuada tellus, at luctus turpis
        elit sit amet quam.
      </li>
    </ul>

    <h5>Definition List</h5>

    <dl>
      <dt>Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</dt>
      <dd>Aliquam tincidunt mauris eu risus.</dd>
    </dl>

    <hr />

    <h5>Blockquote</h5>

    <blockquote>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus magna. Cras in mi at felis
        aliquet congue. Ut a est eget ligula molestie gravida. Curabitur massa. Donec eleifend,
        libero at sagittis mollis, tellus est malesuada tellus, at luctus turpis elit sit amet quam.
        Vivamus pretium ornare est.
      </p>
      <cite>Cicero</cite>
    </blockquote>

    <hr />

    <h5>Buttons</h5>

    <div class="button-group">
      <tfButton :label="'Primary button'" type="primary" />
      <tfButton :label="'Secondary button'" type="secondary" />
      <tfButton :label="'Link button'" type="link" />
    </div>

    <br />

    <h5>Tags</h5>

    <div class="button-group">
      <tfTag :label="'Primary tag'" theme="primary" />
      <tfTag :label="'Secondary tag'" theme="secondary" />
      <tfTag :label="'Default tag'" theme="default" />
    </div>

    <hr />

    <h5>Banners</h5>
  </section>

  <tfBanner
    :title="'Primary banner'"
    :description="'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue mi vitae nisi dictum, ac pellentesque dolor sodales. Praesent non magna faucibus, gravida nisl et, dapibus ex. In pharetra ante ante, vel pharetra metus vulputate sit amet. Sed ullamcorper risus urna, vitae pretium enim cursus auctor. Curabitur ut orci orci.'"
    theme="primary"
  >
    <tfButton :label="'Primary button'" type="primary" />
  </tfBanner>
  <tfBanner
    :title="'Default banner'"
    :description="'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue mi vitae nisi dictum, ac pellentesque dolor sodales. Praesent non magna faucibus, gravida nisl et, dapibus ex. In pharetra ante ante, vel pharetra metus vulputate sit amet. Sed ullamcorper risus urna, vitae pretium enim cursus auctor. Curabitur ut orci orci.'"
    theme="default"
  />
  <tfBanner
    :title="'Secondary banner'"
    :description="'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue mi vitae nisi dictum, ac pellentesque dolor sodales. Praesent non magna faucibus, gravida nisl et, dapibus ex. In pharetra ante ante, vel pharetra metus vulputate sit amet. Sed ullamcorper risus urna, vitae pretium enim cursus auctor. Curabitur ut orci orci.'"
    theme="secondary"
  >
    <tfButton :label="'Secondary button'" type="secondary" />
  </tfBanner>

  <section class="content-section">
    <h5>Cards</h5>

    <div class="content-section--grid">
      <tfCard 
        :title="'Card title'"
        :description="'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue mi vitae nisi dictum, ac pellentesque dolor sodales.'"
        :buttons="[{ label: 'Button', type: 'primary'}]"
      />
      <tfCard 
        :title="'Card title'"
        :description="'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue mi vitae nisi dictum, ac pellentesque dolor sodales. Praesent non magna faucibus, gravida nisl et, dapibus ex. '"
      />
      <tfCard 
        :title="'Card title'"
        :description="'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'"
        :buttons="[{ label: 'Button', }]"
      />
    </div>
  </section>
</template>

<script setup>
import tfButton from '@/components/elements/button/Button.vue';
import tfTag from '@/components/elements/tag/Tag.vue';

import tfBanner from '@/components/patterns/banner/Banner.vue';
import tfCard from '@/components/patterns/card/Card.vue';
</script>
