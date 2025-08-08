import type { Decorator, Meta, StoryObj } from '@storybook/react'
import Loader1 from './Loader1'
import { useStoryContext } from 'storybook/internal/preview-api'


//! first way of passing the loaded data : render
// const meta = {
//     title : "Loader",
//     component:Loader1,
//     decorators:[
//         (Story:any) => {
//             const storyContext = useStoryContext();
//             // console.log(storyContext.loaded.todo);
//             return(
//                 <div style={{marginTop:"5rem"}} >
//                     <Story/>
//                 </div>
//             )
//         }
//     ]
// } satisfies Meta< typeof Loader1 >

// export default meta

// type Story = StoryObj<typeof meta>

// export const Load1 : Story = {
//     loaders:[
//         async () => ({
//             todo:await (await fetch('https://jsonplaceholder.typicode.com/todos/1')).json(),
//         })
//     ],
//     render: (args, { loaded }) => {
//         // The `loaded` field is part of the second argument to the render function
//         const { todo } = loaded;
        
//         // Pass the loaded data as a prop to your component
//         return <Loader1 todo={todo} />;
//     }
// }

//! first way of passing the loaded data : Decorator
const withLoadedData: Decorator = (Story, context) => {
    const { loaded,component:Component, } : any = context;
    // console.log(component);\
    return <Component {...loaded} />;
};
const meta = {
    title : "Loader",
    component:Loader1,
    decorators:[withLoadedData]
} satisfies Meta< typeof Loader1 >

export default meta

type Story = StoryObj<typeof meta>

export const Load1 : Story = {
    loaders:[
        async () => ({
            todo:await (await fetch('https://jsonplaceholder.typicode.com/todos/1')).json(),
        })
    ]
}