import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-docs",
    "@storybook/addon-a11y",
    "@storybook/addon-vitest",
    "@storybook/addon-essentials",
    "@storybook/addon-controls", // Add this
    "@storybook/addon-actions",  // Add this
    // "@storybook/addon-backgrounds", // Make sure this line exists
  ],
  "framework": {
    "name": "@storybook/react-vite",
    "options": {}
  }
};
export default config;