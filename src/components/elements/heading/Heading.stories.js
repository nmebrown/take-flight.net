import preview from '/.storybook/preview';
import tfHeading from './Heading.vue';

const meta = preview.meta({
  title: 'Elements/Headings',
  component: tfHeading,
  argTypes: {
    headingType: { control: { type: 'select' }, options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] },
  },
  parameters: {
    docs: {
      source: {
        code: `
<tfHeading
  :label="label"
  :heading-type="headingType"
  :is-semantic="isSemantic"
/>
        `,
        language: 'html',
      },
    },
  },
});

export const Heading1 = meta.story({
  args: {
    label: 'A page title or largest heading (H1)',
    headingType: 'h1',
  },
});

export const Heading2 = meta.story({
  args: {
    label: 'A section title or large heading (H2)',
    headingType: 'h2',
  },
});

export const Heading3 = meta.story({
  args: {
    label: 'A card title or medium heading (H3)',
    headingType: 'h3',
  },
});

export const Heading4 = meta.story({
  args: {
    label: 'A sidebar title or medium heading (H4)',
    headingType: 'h4',
  },
});

export const Heading5 = meta.story({
  args: {
    label: 'A content title or small heading (H5)',
    headingType: 'h5',
  },
});

export const Heading6 = meta.story({
  args: {
    label: 'A content aside title or smallest heading (H6)',
    headingType: 'h6',
  },
});
