import { Component } from "react";
import IconButton1 from "./IconButton1";
import AcUnitIcon from '@mui/icons-material/AcUnit';
import AlternateEmailIcon from '@mui/icons-material/AlternateEmail';

export default{
    title:"buttons/IconButton",
    Component:IconButton1
}

export const Icon1 = () => <IconButton1 starticon={<AcUnitIcon/>} label="starticon" /> 
export const Icon2 = () => <IconButton1 endicon={<AlternateEmailIcon/>} label="endicon" />