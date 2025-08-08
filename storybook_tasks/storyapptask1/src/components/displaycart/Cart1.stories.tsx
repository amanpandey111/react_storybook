import type { StoryObj, Meta } from "@storybook/react-vite";
import Cart1 from "./Cart1";

const meta = {
    title:"cart/wishlist",
    component:Cart1
} satisfies Meta<typeof Cart1>

export default meta 
type Story = StoryObj<typeof meta>

export const WithoutWishList : Story = {
    args:{
        iswish:false
    }
}

export const withWishList : Story = {
    args:{
        iswish:true
    }
}