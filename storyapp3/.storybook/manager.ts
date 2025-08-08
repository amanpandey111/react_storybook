// // .storybook/manager.ts
import { addons } from '@storybook/addons';
// // import YourTheme from './YourTheme';
// import { themes } from '@storybook/theming';

// addons.setConfig({
// //   theme: YourTheme,
//   theme: themes.dark,
// });



import { create } from '@storybook/theming';

const MyTheme = create({
  base: 'dark',
  brandTitle: '🔥 Custom Themed Storybook',
  brandUrl: 'https://example.com',
  brandImage: 'https://placehold.co/100x40?text=Logo',
  appBg: '#1e1e1e',
  appContentBg: '#2d2d2d',
  colorPrimary: '#ff4785',
  colorSecondary: '#1EA7FD',
});

addons.setConfig({
  theme: MyTheme,
});