import type { Meta,StoryObj } from '@storybook/react';
import Background1 from './Background1';

const meta = {
    title:"Background",
    component:Background1,
    parameters:{
        backgrounds: {
            options: {
                // 👇 Override the default `dark` option
                dark: { name: 'Dark', value: '#000' },
                // 👇 Add a new option
                gray: { name: 'Gray', value: '#CCC' },
            },
            grid: {
                cellSize: 25,
                opacity: 0.5,
                cellAmount: 5,
                offsetX: 0, // Default is 0 if story has 'fullscreen' layout, 16 if layout is 'padded'
                offsetY: 0, // Default is 0 if story has 'fullscreen' layout, 16 if layout is 'padded'
            },
        },
    }
} satisfies Meta<typeof Background1>

export default meta;
 
type Story = StoryObj<typeof meta>
 
export const Back1 : Story = {
    args:{
        content:"Overriden Background"
    },
    parameters:{
        backgrounds:{
            options:{
                dark:{name:"dark",value:"red"}
            }
        }
    }
}
 
export const Back2 : Story = {
    args:{
        content:"Background Accepted"
    }
}

export const Back3 : Story = {
    args:{
        content:"Disbaled Background"
    },
    parameters:{
        backgrounds:{disable:true}
    }
}