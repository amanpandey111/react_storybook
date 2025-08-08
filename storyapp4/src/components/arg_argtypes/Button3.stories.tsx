import type { Meta, StoryObj } from '@storybook/react';
import Button3 from './Button3';

const meta = {
    title : "Args_ArgsType",
    component : Button3,
    args:{
        content:"Common content"
    },
    argTypes:{
        content:{
            control:{
                type:"text"
            },
            description:"Description content",
        }
    },
    tags: ['autodocs'],
} satisfies Meta<typeof Button3>

export default meta
type Story = StoryObj<typeof meta>

export const Primary : Story = {
    // args:{
        // content:"Primary"
    // }
}
export const Secondary : Story = {
    // args:{
    //     content:"Secondary"
    // }
}