import preview from '/.storybook/preview';
import ThemeSwitcher from './ThemeSwitcher.vue';

const meta = preview.meta({
  title: 'Patterns/Theme Switcher',
  component: ThemeSwitcher,
  argTypes: {
    themes: {
      control: { type: 'select' },
      options: ['kestrel', 'bluebird', 'goldfinch', 'cardinal'],
    },
  },
  parameters: {
    docs: {
      source: {
        code: `
<ThemeSwitcher
  :themes="theme"
/>
        `,
        language: 'html',
      },
    },
  },
});

export const Default = meta.story({
  decorators: [() => ({ template: '<div style="min-height: 200px;"><story /></div>' })],
});
