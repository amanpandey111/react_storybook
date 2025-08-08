import { Component } from "react";
import ButtonSize from "./ButtonSize";

export default{
    title:"buttonsize",
    Component:ButtonSize
}

export const Small = () => <ButtonSize bsize="small" />
export const Medium = () => <ButtonSize bsize="medium" />
export const Large = () => <ButtonSize bsize="large" />