import React from 'react';
import { FirstFun } from './Main';
import Footer from './footer';
import SliderComp from './slider';

const Parent = () => {
    return (
        <>
            <FirstFun/>
            <Footer/>
            <SliderComp/>
        </>
    );
}

export default Parent;
