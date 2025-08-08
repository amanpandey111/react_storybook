// import type { Meta,StoryObj } from '@storybook/react';
// import { fn } from 'storybook/test';
// import Actions1 from './Actions1';

// const meta = {
//   component: Actions1,
//   // 👇 Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked
//   args: { onClick: fn() },
// } satisfies Meta<typeof Actions1>;

// export default meta;

// type Story = StoryObj<typeof meta>

// export const Action1 : Story = {
    
// }


//! Another way
// import type { Meta,StoryObj } from '@storybook/react';
// import { action } from 'storybook/actions';
// import Actions1 from './Actions1';

// const meta = {
//   component: Actions1,
//   // 👇 Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked
//   args: { onClick: action('on-click'), },
// } satisfies Meta<typeof Actions1>;

// export default meta;

// type Story = StoryObj<typeof meta>

// export const Action1 : Story = {
    
// }

//! Another way
// Replace your-framework with the framework you are using, e.g. react-vite, nextjs, vue3-vite, etc.
import type { Meta,StoryObj } from '@storybook/react';
import Actions1 from './Actions1';

const meta = {
  component: Actions1,
  // 👇 Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked
//   parameters:{
//     actions: { argTypesRegex: '^on.*' }
//   },
  args:{
    onClick:()=>{console.log("object")}
  }
} satisfies Meta<typeof Actions1>;

export default meta;

type Story = StoryObj<typeof meta>

export const Action1 : Story = {
    
}