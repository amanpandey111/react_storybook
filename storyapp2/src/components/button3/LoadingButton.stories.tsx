import { Component } from "react";
import LoadingButton from "./LoadingButton";

export default{
    title:"buttons/loadingbutton",
    Component:LoadingButton
}

export const Loading1 = () => <LoadingButton content="no loading" isloading={false} />
export const Loading2 = () => <LoadingButton content="loading" isloading={true} position="start" />