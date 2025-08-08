import type { Preview } from '@storybook/react-vite'

// const preview: Preview = {
//   parameters: {
//     controls: {
//       matchers: {
//        color: /(background|color)$/i,
//        date: /Date$/i,
//       },
//       options: {
//         // The `a` and `b` arguments in this function have a type of `import('storybook/internal/types').IndexEntry`. Remember that the function is executed in a JavaScript environment, so use JSDoc for IntelliSense to introspect it.
//         storySort: (a, b) =>
//           a.id === b.id ? 0 : a.id.localeCompare(b.id, undefined, { numeric: true }),
//       },
//     },
//     backgrounds: {
//       options: {
//         // 👇 Default options
//         dark: { name: 'Dark', value: '#333' },
//         light: { name: 'Light', value: '#F7F9F2' },
//         // 👇 Add your own
//         maroon: { name: 'Maroon', value: '#400' },
//       },
//     },
//   },
//   initialGlobals: {
//     // 👇 Set the initial background color
//     backgrounds: { value: 'light' },
//   },
//   // tags:['autodocs']
// };

// export default preview;


const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
};

export default preview;