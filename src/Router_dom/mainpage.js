import React from 'react';
import { BrowserRouter, Routes,Route } from 'react-router-dom';
import Effect from '../Hook_concept/effect';
import FormData from '../form_data_collection/formdata';
import HookConcept from '../Hook_concept/setstate';

const Mainpage = () => {
    return (
        <div>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<FormData />} />
                    <Route path="/effect" element={<Effect/>}/>
                    <Route path='/setstate' element={<HookConcept/>}/>
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default Mainpage;
