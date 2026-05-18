import React from "react";

function FirstFun() {
    return(
        < >
            <h1 id="main">Hi,this is my first react program</h1>
            <h1>first function</h1>
            <SecondFun/>
            <ThirdFun/>
        </>
    );
}

function SecondFun() {
    return(
        <h2>This is second one</h2>
    );
}

export function ThirdFun() {
    return(
        <h3>This is third function</h3>
    );
}

// export default FirstFun;
export {FirstFun,SecondFun};