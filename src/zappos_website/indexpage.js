import React from 'react';
import Navbar from './navbar';
import './indexpage.css';
import { useNavigate } from 'react-router-dom';
import Newnavbar from './newnavbar';

const Indexpage = () => {
    let navigate = useNavigate();
     function wclick() {
        navigate("/womens");
         
     }
     function mclick() {
        navigate("/mens");
     }

    return (
        <div>
            <Newnavbar/>
            <div id='mainimg'>
                <img id="image" src={require("./zappos/download (3).jpg")} alt="Zappos" />
            </div>
            <br/><br/><br/>
            <h1>Win the Season Sale</h1>
            <div id='shop'>
                 <img src={require("./zappos/shop_women.jpg")} 
                onClick={wclick} alt="Shop Now" /> 
                
                <img src={require("./zappos/shop_men.jpg")}
                onClick={mclick} alt="Shop Now" />
                <img src={require("./zappos/shop_kids.jpg")} alt="Shop Now" />
                <img src={require("./zappos/shop_all.jpg")} alt="Shop Now" />
                
            </div>
            <br/><br/>
            <div id='statement'>
                <img src={require("./zappos_images/statement.jpg")} alt="Brands" />
            </div>
            <br/>
            <br/>
            <div id='vacation'>
                <h3 style={{ overflow:'hidden' }}>Vacation Mode</h3>
                
                <div id='vactimage'>
                    
                     <img src={require("./zappos_images/vact_1.jpg")} alt="Vacation Mode" />
                        
                    
                    <img src={require("./zappos_images/vact_2.jpg")} alt="Vacation Mode" />
                    <img src={require("./zappos_images/vact_3.jpg")} alt="Vacation Mode" />
                    <img src={require("./zappos_images/vact_4.jpg")} alt="Vacation Mode" />
                    <img src={require("./zappos_images/vact_5.jpg")} alt="Vacation Mode" />  
                    
                </div>
            </div>
            <div id='graduation'>
                <img src={require("./zappos_images/gradutaion.jpg")} alt="Graduation" />
            </div>
            
        </div>
    );
}

export default Indexpage;
