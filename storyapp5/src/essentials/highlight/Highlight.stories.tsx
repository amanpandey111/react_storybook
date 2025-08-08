// Replace your-framework with the framework you are using, e.g. react-vite, nextjs, nextjs-vite, etc.
import type { Meta, StoryObj } from '@storybook/react';

import { useChannel } from 'storybook/preview-api';
import { HIGHLIGHT } from 'storybook/highlight';

import Highlight from './Highlight';

const meta = {
    title:"Highlight",
  component: Highlight,
} satisfies Meta<typeof Highlight>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Highlighted: Story = {
//   decorators: [
//     (storyFn) => {
//       const emit = useChannel({});
//       emit(HIGHLIGHT, {
//         selectors: ['h2', 'a', '.storybook-button'],
//       });
//       return storyFn();
//     },
//   ],

// decorators: [
//     (storyFn) => {
//       const emit = useChannel({});
//       emit(HIGHLIGHT, {
//         selectors: ['h2', 'a', '.storybook-button'],
//         styles: {
//           backgroundColor: `color-mix(in srgb, hotpink, transparent 90%)`,
//           outline: '3px solid hotpink',
//           animation: 'pulse 3s linear infinite',
//           transition: 'outline-offset 0.2s ease-in-out',
//         },
//         hoverStyles: {
//           outlineOffset: '3px',
//         },
//         focusStyles: {
//           backgroundColor: 'transparent',
//         },
//         keyframes: `@keyframes pulse {
//           0% { outline-color: rgba(255, 105, 180, 1); }
//           50% { outline-color: rgba(255, 105, 180, 0.2); }
//           100% { outline-color: rgba(255, 105, 180, 1); }
//         }`,
//       });
//       return storyFn();
//     },
//   ],

 decorators: [
    (storyFn) => {
      const emit = useChannel({});
      emit(HIGHLIGHT, {
        selectors: ['h2', 'a', '.storybook-button'],
        menu: [
          [
            {
              id: 'button-name',
              title: 'Login',
              description: 'Navigate to the login page',
              clickEvent: 'my-menu-click-event',
            },
            {
              id: 'h2-home',
              title: 'Acme',
              description: 'Navigate to the home page',
            },
          ],
        ],
      });
      return storyFn();
    },
  ],
};