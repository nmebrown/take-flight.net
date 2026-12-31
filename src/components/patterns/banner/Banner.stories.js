import preview from '/.storybook/preview';
import tfBanner from './Banner.vue';

const meta = preview.meta({
  title: 'Patterns/Banners',
  component: tfBanner,
  argTypes: {
    theme: { control: { type: 'select' }, options: ['default', 'primary', 'secondary'] },
  },
  parameters: {
    docs: {
      source: {
        code: `
<tfBanner
  :title="title"
  :description="description"
  :meta="meta"
  :theme="theme"
/>
        `,
        language: 'html',
      },
    },
  },
});

export const Default = meta.story({
  args: {
    title: 'Banner on default theme',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue mi vitae nisi dictum, ac pellentesque dolor sodales. Praesent non magna faucibus, gravida nisl et, dapibus ex. In pharetra ante ante, vel pharetra metus vulputate sit amet. Sed ullamcorper risus urna, vitae pretium enim cursus auctor. Curabitur ut orci orci.',
    meta: 'A small meta string',
    theme: 'default',
  },
});

export const Primary = meta.story({
  args: {
    title: 'Banner on primary theme',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue mi vitae nisi dictum, ac pellentesque dolor sodales. Praesent non magna faucibus, gravida nisl et, dapibus ex. In pharetra ante ante, vel pharetra metus vulputate sit amet. Sed ullamcorper risus urna, vitae pretium enim cursus auctor. Curabitur ut orci orci.',
    meta: 'A small meta string',
    theme: 'primary',
  },
});

export const Secondary = meta.story({
  args: {
    title: 'Banner on secondary theme',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue mi vitae nisi dictum, ac pellentesque dolor sodales. Praesent non magna faucibus, gravida nisl et, dapibus ex. In pharetra ante ante, vel pharetra metus vulputate sit amet. Sed ullamcorper risus urna, vitae pretium enim cursus auctor. Curabitur ut orci orci.',
    meta: 'A small meta string',
    theme: 'secondary',
  },
});
