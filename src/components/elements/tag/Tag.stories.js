import preview from '/.storybook/preview';
import tfTag from './Tag.vue';

const meta = preview.meta({
  title: 'Elements/Tags',
  component: tfTag,
  argTypes: {
    theme: { control: { type: 'select' }, options: ['primary', 'secondary'] },
    size: { control: { type: 'select' }, options: ['small', 'medium', 'large'] },
  },
  parameters: {
    docs: {
      source: {
        code: `
<tfTag
  :label="label"
  :theme="theme"
  :size="size"
/>
        `,
        language: 'html',
      },
    },
  },
});

export const Default = meta.story({
  args: {
    label: 'Tag',
    theme: 'default',
  },
});

export const Primary = meta.story({
  args: {
    label: 'Tag',
    theme: 'primary',
  },
});

export const Secondary = meta.story({
  args: {
    label: 'Tag',
    theme: 'secondary',
  },
});

export const Small = meta.story({
  args: {
    label: 'Small tag',
    size: 'small',
  },
});

export const Medium = meta.story({
  args: {
    label: 'Medium tag',
    size: 'medium',
  },
});

export const Large = meta.story({
  args: {
    label: 'Large tag',
    size: 'large',
  },
});
