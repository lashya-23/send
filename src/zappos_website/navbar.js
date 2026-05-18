import React from 'react';
import './navbar.css';
import { FaUserCircle } from 'react-icons/fa';
import { RiShoppingBag4Line } from "react-icons/ri";
import { IoReorderThreeOutline } from "react-icons/io5";



const Navbar = () => {
   const LoginIcon = () => {
  return <FaUserCircle size={40}  />;
};

  
    return (
        <div>
            <div id='black'>
                <center><h6 style={{padding:"2px" ,fontFamily:"Arial, Helvetica, sans-serif"}}>/ * / * / * / * /  Spring sandals that keep up with your plans.Shop Now / * / * / * / * /</h6></center>
            </div>
            <div id='one'>
                <div id='sub1'>
                    <div id='logo'>
                         <img src={require('./zappos/logo.jpg')}  
                          alt="Logo" /> 
                         {/* Zappos */}
                    </div>
                    <div id='searchform'>
                        <input type="text" 
                         placeholder='Search for shoes, clothing, handbags, and more'
                          id='search'/>
                        <button id='searchbtn'>SEARCH</button>
                    </div>
                </div>
                <div id='sub2'>
                     <div id='sign'>{LoginIcon()}</div>
                     <div id='cart'><RiShoppingBag4Line  size={40}/></div>
                     <IoReorderThreeOutline  size={30}/>
                </div>
            </div>
            <div id='two'>
                <div id='categories'>
                    <div>Women</div>
                    <div>Men</div>
                    <div>Kids</div>
                    <div>Brands</div>
                    <div>Sneakers</div>
                    <div>Sports</div>
                    <div>Sale</div>
                    
                </div>
                <div id='help'>Help & Support</div>
            </div>
            <hr/>
            
       
        </div>
    );
}

export default Navbar;
