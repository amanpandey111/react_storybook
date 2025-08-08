//todo : writing stories inside a story

import { Primary } from "../button1/Button1.stories";
import { Warning } from "../button1/Button1.stories";
import { Large } from "../Input/ButtonSize.stories";
import { Secondary } from "../button1/Button1.stories";
import { Component } from "react";

export default{
    title:"subscription",
    Component:Large, Warning
}

export const PrimarySubscription = () => {
    return(
        <>
          <Large/>
          <Warning/>
        </>
    )
}