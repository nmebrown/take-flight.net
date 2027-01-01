import preview from '/.storybook/preview';
import PageTemplate from './PageTemplate.vue';

const meta = preview.meta({
  title: 'Templates/Page Template',
  component: PageTemplate,
  parameters: {
    docs: {
      source: {
        code: `
<PageTemplate
  :title="title"
  :meta="meta"
  :description="description"
/>
        `,
        language: 'html',
      },
    },
  },
});

export const Default = meta.story({
  args: {
    title: 'Page title',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue mi vitae nisi dictum, ac pellentesque dolor sodales. Praesent non magna faucibus, gravida nisl et, dapibus ex. In pharetra ante ante, vel pharetra metus vulputate sit amet. Sed ullamcorper risus urna, vitae pretium enim cursus auctor. Curabitur ut orci orci.',
    meta: 'A small meta string',
  },
});
