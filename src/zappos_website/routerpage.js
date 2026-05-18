import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Indexpage from "./indexpage";
import Womenpage from "./womenpage";
import Menspage from "./menspage";
import Viewcart from "./viewcart";
import Addcart from "./addcart";
function Linkrouter(params) {
    return(
        <div>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Indexpage/>}/>
                    <Route path="/womens" element={<Womenpage/>}/>
                    <Route path="/womens/:id" element={<Viewcart/>}/>
                    <Route path="/mens" element={<Menspage/>}/>
                    <Route path="/Addcart" element={<Addcart/>}/>
                </Routes>
            </BrowserRouter>
            
        </div>
    );
}
export default Linkrouter;