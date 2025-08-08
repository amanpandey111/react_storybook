import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-docs",
    "@storybook/addon-a11y",   //todo This should be there
    "@storybook/addon-vitest",
    // Path to our local addon, now relative to the .storybook folder
    // '../src/components/ui_addons/background-color-addon/preset.ts',
    '../src/components/ui_addons/preset.ts'
  ],
  "framework": {
    "name": "@storybook/react-vite",
    "options": {}
  }
};
export default config;