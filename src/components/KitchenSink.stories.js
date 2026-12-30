import preview from '/.storybook/preview';
import KitchenSinkPage from './KitchenSink.vue';

const meta = preview.meta({
  title: 'Utilities/Kitchen Sink',
  component: KitchenSinkPage,
});

export const KitchenSink = meta.story({});
