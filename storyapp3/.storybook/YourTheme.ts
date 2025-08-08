// storybook/CustomTheme.ts
import { create } from '@storybook/theming';

export default create({
  base: 'dark', // or 'dark'
  brandTitle: 'My Custom Storybook',
  brandUrl: 'https://your-site.com',
  brandImage: 'https://your-site.com/logo.svg',
  colorPrimary: '#007acc',
  colorSecondary: '#ff4785',

  appBg: '#f6f9fc',
  appContentBg: '#ffffff',
  appBorderColor: '#cccccc',
  appBorderRadius: 4,

  fontBase: '"Open Sans", sans-serif',
  fontCode: 'monospace',
});
