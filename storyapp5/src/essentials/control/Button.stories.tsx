import type { Meta, StoryObj } from "@storybook/react";
import Buttonc from "./Buttonc";

// const meta = {
//     title:"Controls",
//     component:Buttonc,
//     argTypes:{
//         variant:{
//             options: ['primary', 'secondary'],
//             control: { type: 'radio' },
//         }
//     }

// } satisfies Meta<typeof Buttonc>
// export default meta

// type Story = StoryObj<typeof meta>

// export const Control1 : Story = {
//     args:{
//         content:"Control1",
//     },
//     // argTypes:{
//     //     variant:{
//     //         options: ['primary', 'secondary'],
//     //         control: { type: 'radio' },
//     //     }
//     // }
// }

// export const Control2 : Story = {
//     args:{
//         content:"Control2"
//     }
// }

//! Fully Custom Args
// type PagePropsAndCustomArgs = React.ComponentProps<typeof Buttonc> & { footer?: string };
// const meta = {
//     title:"Controls",
//     component:Buttonc,
//     render: ({ footer,...args}) => (
//         <Buttonc {...args}>
//           <footer>{footer}</footer>
//           <h1>Hello world</h1>
//         </Buttonc>
//     ),

// } satisfies Meta<typeof Buttonc>
// export default meta

// type Story = StoryObj<typeof meta>

// export const Control1 : Story = {
//     args:{
//         content:"Control1",
//         footer: 'Built with Storybook',
//     },
// } satisfies Story

// export const Control2 : Story = {
//     args:{
//         content:"Control2",
//         footer:"second footer"
//     }
// }


//! Dealing With Complex Values
// const meta = {
//     title:"Controls",
//     component:Buttonc,
//     argTypes: {
//         propertyA: {
//            options: ['Item One', 'Item Two', 'Item Three'],
//            control: { type: 'select' }, // Automatically inferred when 'options' is defined
//         },
//         propertyB: {
//            options: ['Another Item One', 'Another Item Two', 'Another Item Three'],
//            control: { type: 'select' }
//         },
//     },
// } satisfies Meta<typeof Buttonc>
// export default meta

// type Story = StoryObj<typeof meta>
// const someFunction = (valuePropertyA:string, valuePropertyB:string) => {
//   console.log({valuePropertyA,valuePropertyB});
//   let variant = "outlined"; let color = "warning" ; let text = ""
//   if(valuePropertyA=="Item One" && valuePropertyB=="Another Item One"){
//     variant="contained";color="success";text="Success"
//   }else if(valuePropertyA=="Item Two" && valuePropertyB=="Another Item Two"){
//     variant="contained";color="success";text="Success"
//   }else if(valuePropertyA=="Item Three" && valuePropertyB=="Another Item Three"){
//     variant="contained";color="success";text="Success"
//   }

//   return {valuePropertyA,valuePropertyB,variant,color,text}
// };

// export const Control1 : Story = {
//     render: (args) => {
//         const { propertyA, propertyB } = args;
//         //👇 Assigns the function result to a variable
//         const someFunctionResult = someFunction(propertyA, propertyB);

//         return <Buttonc {...args} someProperty={someFunctionResult} />;
//     },
//     args: {
//         propertyA: 'Item One',
//         propertyB: 'Another Item One',
//         content:"Controls"
//     },
// }


//! Dealing with complex value part 2
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

const arrows = { ArrowUpwardIcon, ArrowDownwardIcon, KeyboardArrowLeftIcon, KeyboardArrowRightIcon };

const meta = {
    title: "Controls",
    component: Buttonc,
    argTypes: {
        arrow: {
            options: Object.keys(arrows), // An array of serializable values
            mapping: arrows, // Maps serializable option values to complex arg values
            control: {
                type: 'select', // Type 'select' is automatically inferred when 'options' is defined
                labels: {
                    // 'labels' maps option values to string labels
                    ArrowUpwardIcon: 'Up',
                    ArrowDownwardIcon: 'Down',
                    KeyboardArrowLeftIcon: 'Left',
                    KeyboardArrowRightIcon: 'Right',
                },
            },
        },
    },
} satisfies Meta<typeof Buttonc>
export default meta

type Story = StoryObj<typeof meta>

export const Control1: Story = {
    args: {
        propertyA: 'Item One',
        propertyB: 'Another Item One',
        content: "Controls",
        arrow: "Up"
    },
}