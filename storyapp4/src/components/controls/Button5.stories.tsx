import type { Meta, StoryObj } from '@storybook/react';
import Button5 from './Button5';

const meta = {
    title:"Controls",
    component:Button5
} satisfies Meta<typeof Button5>

export default meta

type Story = StoryObj<typeof meta>

export const Controls = {
    args:{
        btext:"Controls Button"
    }
}