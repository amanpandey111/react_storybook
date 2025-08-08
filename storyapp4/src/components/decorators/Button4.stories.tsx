import type { Meta, StoryObj } from '@storybook/react';
import Button4 from './Button4';

//! Here we only learnt about the first argument of decorator
// const meta = {
//     title:"Decorator",
//     component:Button4,
//     decorators:[
//         (Component) => (
//             <div style={{marginTop:"10rem",marginLeft:"10rem"}} >
//                 <Component/>
//             </div>
//         )
//     ]
// } satisfies Meta<typeof Button4>

// export default meta

// type Story = StoryObj<typeof meta>

// export const Primary : Story = {
//     args:{
//         content:"Primary decoorator"
//     }
// }
// export const Secondary : Story = {
//     args:{
//         content:"Secondary Decorator"
//     }
// }

//! Here we will learn about it's second argument which is "parameters"
const meta = {
    title:"Decorator",
    component:Button4,
    decorators:[
        (Component,{parameters}) => {
            console.log(parameters);
            const { docs } = parameters;console.log(docs);
            if(docs.story.inline){
                return(
                    <div style={{marginTop:"10rem",marginLeft:"10rem"}} >
                        <Component/>
                    </div>
                )
            }
            else{
                return(
                    <div style={{marginTop:"5rem",marginLeft:"5rem"}} >
                        <Component/>
                    </div>
                )
            }
        }
    ]
} satisfies Meta<typeof Button4>

export default meta

type Story = StoryObj<typeof meta>

export const Primary : Story = {
    args:{
        content:"Primary decoorator"
    }
}
export const Secondary : Story = {
    args:{
        content:"Secondary Decorator"
    }
}