import React from 'react';
import './viewcart.css';
import { useState } from 'react';
import Newnavbar from './newnavbar';

const Viewcart = () => {
    const [viewprod,setprod]=useState(JSON.parse(localStorage.getItem("viewcart")) || []);
    function imagechange(mainind,subind) {
        return document.getElementById(`mainimg-${mainind}`).src=document.getElementById(`subimgs-${subind}`).src;
        // console.log(mainind,subind);
        
        // document.getElementById(`mainimg-${mainind}`).src=document.getElementById(`subimgs-${subind}`).src;
    }
    return (
        <div>
            <Newnavbar/>
            <section id="product-info">

        {viewprod.map((v,mainind)=>{
            let {title,id,model,gender,price,count,img,subimgs}=v;
            return(
                <>
                    <div className="item-image-parent">
                        <div className="item-list-vertical">
                            {subimgs.map((subimg,subind)=>{
                                // console.log(subind);
                                    return(
                                        <div className="thumb-box" key={subind}>
                                            <img src={subimg}  id={`subimgs-${subind}`}
                                            onclick={() => {imagechange({mainind},{subind})}} alt="thumbnail" />
                                            <br/>
                                        </div>
                                    );
                                })}
                            
                            
                        </div>
                        <div className="item-image-main" key={mainind}>
                            <img src={img} id={`mainimg-${mainind}`} alt="default" />
                        </div>
                    </div>

                    <div className="item-info-parent">
                        {/* main info */}
                        <div className="main-info">
                            <h4>{title}</h4>
                            <div className="star-rating">
                                <span>★★★★</span>★            
                            </div>
                            <p>Price: <span id="price">₹{price} </span></p>
                        </div>
                        {/* Choose  */}
                        <div className="select-items">
                            <div className="change-color">
                                <label><b>Colour:</b> Black</label><br/>
                                <div className="thumb-box">
                                    <img src="https://i.ibb.co/QjkJJk3/select1.jpg" alt="thumbnail" />
                                </div>
                                <div className="thumb-box">
                                    <img src="https://i.ibb.co/C297yD0/select2.jpg" alt="thumbnail" />
                                </div>
                            </div>
                            <div className="change-size">
                                <label><b>Size:</b></label><br/>
                                <select>
                                    <option>S</option>
                                    <option>M</option>
                                    <option>L</option>
                                    <option>XL</option>
                                    <option>2XL</option>
                                </select>
                            </div>
                            <div className="description">
                                <ul>
                                    <li>Care Instructions: Water proof</li>
                                    <li>Fit Type: {model}</li>
                                    <li>Color name: Black-White</li>
                                    <li>Gender: {gender}</li>
                                    <li>Pattern: Solid</li>
                                </ul>
                            </div>
                        </div>
                        {/*  Description  */}
                    </div>
                </>
            );
        })}
    </section>
        </div>
    );
}

export default Viewcart;
