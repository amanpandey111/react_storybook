//! Args : Old Way 
// import Button1 from "./Button1";
// import Center from "../Center/Center";
// import type { Meta, StoryObj } from '@storybook/react';

// export default{
//     title:"buttons/Button",
//     Component:Button1,
//     args: {
//         children:"Hello World"
//     }
// }

// export const Primary = () => <Center> <Button1 variant="primary" /> </Center>
// export const Secondary = () => <Button1 variant="secondary" />
// export const Success = () => <Button1 variant="success" />
// export const Danger = () => <Button1 variant="danger" />
// export const Warning = () => <Button1 variant="warning" />

// const Template = (args:any|unknown) => <Button1 {...args} />
// // const Template: ComponentStory<typeof Button1> = (args:any) => <Button1 {...args} />;

// export const PrimaryA = Template.bind({})
// PrimaryA.args = {
//     variant:'warning',
//     children:'Primary Args'
// }

// export const LongPrimaryA = Template.bind({})
// LongPrimaryA.args = {
//     ...PrimaryA.args,
//     children:"Long Primary Args"
// }

// export const SecondaryA = Template.bind({})
// SecondaryA.args={
//     variant:"secondary",
// }

//! New Way of Args
// import Button1 from "./Button1";
// import Center from "../Center/Center";
// import type { Meta, StoryObj } from '@storybook/react';

// export default{
//     title:"buttons/Button",
//     component:Button1,
//     args: {
//         children:"Hello World"
//     }
// }

// export const Primary = () => <Center> <Button1 variant="primary" /> </Center>
// export const Secondary = () => <Button1 variant="secondary" />
// export const Success = () => <Button1 variant="success" />
// export const Danger = () => <Button1 variant="danger" />
// export const Warning = () => <Button1 variant="warning" />

// export const meta = {
//     component:Button1
// } satisfies Meta<typeof Button1>;
// type Story = StoryObj<typeof meta>

// export const PrimaryA: Story = {
//     args:{
//         variant:'warning',
//         children:'Primary Args'
//     }
// }

// export const LongPrimaryA : Story = {
//     args:{
//         ...PrimaryA.args,
//         children:"Long Primary Args"
//     }
// }

// export const SecondaryA : Story = {
//     args : {
//         variant:"secondary"
//     }
// }

//! Component args
// import Button1 from "./Button1";
// import Center from "../Center/Center";
// import type { Meta, StoryObj } from '@storybook/react';

// export const Primary = () => <Center> <Button1 variant="primary" /> </Center>
// export const Secondary = () => <Button1 variant="secondary" />
// export const Success = () => <Button1 variant="success" />
// export const Danger = () => <Button1 variant="danger" />
// export const Warning = () => <Button1 variant="warning" />

// const meta = {
//     title:"buttons/Button",
//     component:Button1,
//     args:{
//         variant:"warning"
//     }
// } satisfies Meta<typeof Button1>;
// export default meta;
// type Story = StoryObj<typeof meta>

// export const PrimaryA: Story = {
//     args:{
//         // variant:'warning',
//         children:'Primary Args'
//     }
// }

// export const LongPrimaryA : Story = {
//     args:{
//         ...PrimaryA.args,
//         children:"Long Primary Args"
//     }
// }

// export const SecondaryA : Story = {
//     args : {
//         // variant:"secondary"
//         children:"secondary args"
//     }
// }

//! Decorators
import { Children } from "react";
import Center from "../Center/Center";
import Button1 from "./Button1";

export default{
    title:"buttons/Button",
    Component:Button1,
    args: {
        children:"Hello World"
    },
    // decorators:[ (story:any) => <Center>{story()}</Center> ]
};

export const Primary = () => <Button1 variant="primary" />
export const Secondary = () => <Button1 variant="secondary" />
export const Success = () => <Button1 variant="success" />
export const Danger = () => <Button1 variant="danger" />
export const Warning = () => <Button1 variant="warning" />

const Template = (args:any) => <Button1 {...args} />

export const PrimaryA = Template.bind({})
PrimaryA.args = {
    variant:'warning',
    children:'Primary Args'
}

export const LongPrimaryA = Template.bind({})
LongPrimaryA.args = {
    ...PrimaryA.args,
    children:"Long Primary Args"
}

export const SecondaryA = Template.bind({})
SecondaryA.args={
    variant:"secondary",
}