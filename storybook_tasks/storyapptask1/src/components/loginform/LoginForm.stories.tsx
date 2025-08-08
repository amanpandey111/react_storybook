import type { StoryObj, Meta } from "@storybook/react-vite";
import LoginForm from "./LoginForm";
import { fn, userEvent, within } from 'storybook/test'; // Correct import for mocking functions

const meta = {
    title:"Forms/LoginForm",
    component:LoginForm,
    parameters:{
        layout:"centered",
    },
    // argTypes:{
    //     onSubmit:{ action: 'form submitted' }
    // },
    args:{
        onSubmit:fn(),
    }
} satisfies Meta<typeof LoginForm>

export default meta

type Story = StoryObj<typeof meta>

export const DefaultLogin : Story = {}

export const IncorrectEmail : Story = {
    play: async({canvasElement})=>{
        const canvas = within(canvasElement);
        // console.log(canvas);
        await userEvent.type(canvas.getByPlaceholderText('Enter Email'),"shivam@gmail.com")
        await userEvent.type(canvas.getByPlaceholderText('Enter Password'),"12345678")
        const submitbutton = canvas.getByRole('button',{name:/log in/i});
        await userEvent.click(submitbutton)
    }
}

export const IncorrectPassword : Story = {
    play: async({canvasElement})=>{
        const canvas = within(canvasElement)
        await userEvent.type(canvas.getByPlaceholderText('Enter Email'),'aman@gmail.com')
        await userEvent.type(canvas.getByPlaceholderText('Enter Password'),"1234567")
        const submitbutton = canvas.getByRole('button',{name:/log in/i})
        await userEvent.click(submitbutton)
    }
}

export const SubmittedForm : Story = {
    play: async({canvasElement})=>{
        const canvas = within(canvasElement)
        await userEvent.type(canvas.getByPlaceholderText('Enter Email'),'aman@gmail.com')
        await userEvent.type(canvas.getByPlaceholderText('Enter Password'),'12345678')
        const submitbutton = canvas.getByRole('button',{name:/log in/i})
        await userEvent.click(submitbutton)
    }
}