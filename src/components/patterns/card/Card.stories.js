import preview from '/.storybook/preview';
import tfCard from './Card.vue';

const meta = preview.meta({
  title: 'Patterns/Cards',
  component: tfCard,
  argTypes: {
    theme: { control: { type: 'select' }, options: ['default', 'primary', 'secondary'] },
  },
  parameters: {
    docs: {
      source: {
        code: `
<tfCard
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
    title: 'Card on default theme',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue mi vitae nisi dictum, ac pellentesque dolor sodales. Praesent non magna faucibus, gravida nisl et, dapibus ex. In pharetra ante ante, vel pharetra metus vulputate sit amet. Sed ullamcorper risus urna, vitae pretium enim cursus auctor. Curabitur ut orci orci.',
    meta: 'A small meta string',
    buttons: [{ label: 'Card button', type: 'primary' }],
  },
});
