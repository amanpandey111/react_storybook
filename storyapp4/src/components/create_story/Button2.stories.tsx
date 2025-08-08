import type { Meta, StoryObj } from '@storybook/react';
import Button2 from './Button2';

const meta = {
    title:"version9/FirstButton",
    component:Button2
} satisfies Meta<typeof Button2>

export default meta
type Story = StoryObj<typeof meta>;

export const FirstButton : Story = {
    args:{
        content:"First Button"
    }
}