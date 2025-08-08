import type { Decorator, Meta, StoryObj } from '@storybook/react'
import Tags1 from './Tags1'

//!  Tags : Example1
// const meta = {
//     title:"Tags",
//     component:Tags1,
//     tags:['autodocs']
// } satisfies Meta<typeof Tags1>

// export default meta

// type Story = StoryObj<typeof meta>

// export const Types1 : Story = {
//     args:{
//         content:"Learn Tags"
//     },
//     tags:['!autodocs','stable']
// }

// export const Types2 : Story = {
//     args:{
//         content:"second component of tag"
//     },
//     tags:['experimental']
// }

// export const Type3 : Story = {
//     tags:['!test'],
//     args:{
//         content:"third Argument"
//     }
// }

//!  Tags : Example2
// const meta = {
//     title:"Tags",
//     component:Tags1,
//     tags:['autodocs','!dev']
// } satisfies Meta<typeof Tags1>

// export default meta

// type Story = StoryObj<typeof meta>

// export const Types1 : Story = {
//     args:{
//         content:"Learn Tags"
//     },
// }

// export const Types2 : Story = {
//     args:{
//         content:"second component of tag"
//     },
// }

// export const Type3 : Story = {
//     args:{
//         content:"third Argument"
//     }
// }

const meta = {
    title:"Tags",
    component:Tags1,
    tags:['autodocs']
} satisfies Meta<typeof Tags1>

export default meta

type Story = StoryObj<typeof meta>

export const Types1 : Story = {
    args:{
        content:"Learn Tags"
    },
}

export const Types2 : Story = {
    args:{
        content:"second component of tag"
    },
}

export const Type3 : Story = {
    args:{
        content:"third Argument"
    }
}