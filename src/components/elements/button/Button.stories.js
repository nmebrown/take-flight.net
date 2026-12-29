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
    type: 'primary',
    label: 'Button',
  },
});

export const Secondary = meta.story({
  args: {
    type: 'secondary',
    label: 'Button',
  },
});

export const Link = meta.story({
  args: {
    type: 'link',
    label: 'Link',
  },
});

export const Small = meta.story({
  args: {
    size: 'small',
    label: 'Button',
  },
});

export const Medium = meta.story({
  args: {
    size: 'medium',
    label: 'Button',
  },
});

export const Large = meta.story({
  args: {
    size: 'large',
    label: 'Button',
  },
});
