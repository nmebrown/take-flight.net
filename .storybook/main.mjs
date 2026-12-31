import { defineMain } from '@storybook/vue3-vite/node';

export default defineMain({
  framework: "@storybook/vue3-vite",
  addons: [
    "@chromatic-com/storybook",
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  stories: [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  storySorts: [
    {
      method:  'alphabetical',
    },
  ],
  core: {
    disableWhatsNewNotifications: true,
  },
  features: {
    sidebarOnboardingChecklist: false,
  }
});