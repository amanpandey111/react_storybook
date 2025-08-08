import type { Meta, StoryObj } from '@storybook/react';
import Parameter1 from './Parameter1';

const meta = {
    component:Parameter1,
    title:"Parameter"
} satisfies Meta<typeof Parameter1>;

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
    parameters: {
    backgrounds: {
      options: {
        red: { name: 'Red', value: '#f00' },
        green: { name: 'Green', value: '#0f0' },
        blue : { name:'blue', value:'blue' },
        yellow: { name: 'Yellow', value: 'yellow' },
      },
    },
    layout: 'centered',
    // controls: {
    //   exclude: ['backgrounds'], // backgroundColor control will not show for this story
    // },
  },
  args:{
    content:"Parameter"
  }
}