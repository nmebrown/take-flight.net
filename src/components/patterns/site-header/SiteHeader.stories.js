import preview from '/.storybook/preview';
import SiteHeader from './SiteHeader.vue';

const meta = preview.meta({
  title: 'Patterns/Site Header',
  component: SiteHeader,
  parameters: {
    docs: {
      source: {
        code: `
<SiteHeader />
        `,
        language: 'html',
      },
    },
  },
});

export const Default = meta.story({});
