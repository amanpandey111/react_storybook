import type { Preview } from '@storybook/react-vite'
import { INITIAL_VIEWPORTS } from 'storybook/viewport';
const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    // viewport:{
    //   option:INITIAL_VIEWPORTS
    // }
  },
  // initialGlobals: {
  //   viewport: { value: 'ipad', isRotated: false },
  // },
};

export default preview;