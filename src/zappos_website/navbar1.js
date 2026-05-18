import React from 'react';
import { IoReorderThreeOutline } from "react-icons/io5";
import './navbar1.css';

const Navbar1 = () => {
    let allowed=true;
    const changethecontent = (params) => {
        if (allowed) {
            document.getElementById('show').style.display='block';
            allowed=false;
        } else {
            document.getElementById('show').style.display='none';
            allowed=true;
        }
    };

    return (
        <div>
            <div id='parentcomponent'>
                <div id='logo'>logo</div>
                <div id='content'>
                        <div>home</div>
                        <div>signin</div>
                        <div>cart</div>
                </div>
                <div id='inputbar'>
                    <input type='text' id='input' placeholder='search your product'/>
                </div>
                <div id='barpare'>
                    <div id='bar'>
                        <span><IoReorderThreeOutline  size={30} onClick={changethecontent}/></span></div>
                    <div id='show'>
                        <div>home</div>
                        <div>signin</div>
                        <div>cart</div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Navbar1;
