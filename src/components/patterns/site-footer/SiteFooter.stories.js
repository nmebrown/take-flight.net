import preview from '/.storybook/preview';
import SiteFooter from './SiteFooter.vue';

const meta = preview.meta({
  title: 'Patterns/Site Footer',
  component: SiteFooter,
  parameters: {
    docs: {
      source: {
        code: `
<SiteFooter />
        `,
        language: 'html',
      },
    },
  },
});

export const Default = meta.story({});
