import preview from '/.storybook/preview';
import tfButton from './Button.vue';

const meta = preview.meta({
  title: 'Elements/Buttons',
  component: tfButton,
  argTypes: {
    type: { control: { type: 'select' }, options: ['primary', 'secondary', 'link'] },
    size: { control: { type: 'select' }, options: ['small', 'medium', 'large'] },
  },
  parameters: {
    docs: {
      source: {
        code: `
<tfButton
  :label="label"
  :type="type"
  :size="size"
/>
        `,
        language: 'html',
      },
    },
  },
});

export const Primary = meta.story({
  args: {
    label: 'Button',
    type: 'primary',
  },
});

export const Secondary = meta.story({
  args: {
    label: 'Button',
    type: 'secondary',
  },
});

export const Link = meta.story({
  args: {
    label: 'Link',
    type: 'link',
  },
});

export const Small = meta.story({
  args: {
    label: 'Button',
    size: 'small',
  },
});

export const Medium = meta.story({
  args: {
    label: 'Button',
    size: 'medium',
  },
});

export const Large = meta.story({
  args: {
    label: 'Button',
    size: 'large',
  },
});
