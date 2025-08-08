import type { Meta, StoryObj } from "@storybook/react-vite";
import Cart from "./Cart";

const meta = {
    component:Cart,
    title:"cart/course",
    parameters:{
        layout:"centered"
    },
    args:{
        cname:"React",
        instrcutor:"Hitest",
        description:"MERN stands for MongoDB, Express.js, React, and Node.js — a popular JavaScript-based full-stack development stack for building dynamic web applications.",
        location:"online",
        price:"299",
        rating:"4.5",
        rcount:"100"
    },
} satisfies Meta<typeof Cart>

export default meta
type Story = StoryObj<typeof meta>

export const DisplayCart : Story = {
}
export const Enrolled : Story = {
    args:{
        enrolled:true
    }
}