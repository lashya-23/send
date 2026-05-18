import React, { useEffect, useState } from 'react';
import Newnavbar from './newnavbar';
import './womenspage.css';
import AlwaysOpenExample from './accordation';
import { IoMdStarOutline } from "react-icons/io";
import { IoIosStar } from "react-icons/io";
 import { Link,useNavigate} from 'react-router-dom';

const Womenpage = () => {
    const [products,setproducts]=useState([
        {title:"Franco Sarto",id:1,model:"Classic",gender:"Women",price:200,rating:2,
            img:require("./zappos_images/one.jpg"),
            subimgs:[require("./zappos_images/sub1 (1).jpg"),require("./zappos_images/sub1 (2).jpg"),require("./zappos_images/sub1 (3).jpg") ]  },
       {title:"Ecco",id:2,model:"Urban",gender:"Women",price:170,rating:4,img:require("./zappos_images/two.jpg")},
        {title:"Brooks",id:3,model:"Running",gender:"Women",price:150,rating:4,img:require("./zappos_images/three.jpg")},
        {title:"Taos Footwear",id:4,model:"Casual",gender:"Women",price:112,rating:4,img:require("./zappos_images/four.jpg")},
        {title:"Clarks",id:5,model:"Oxford",gender:"Women",price:180,rating:3,img:require("./zappos_images/five.jpg")},
        {title:"Skechers",id:6,model:"Go Walk",gender:"Women",price:160,rating:4,img:require("./zappos_images/six.jpg")},
        {title:"New Balance",id:7,model:"Fresh Foam",gender:"Women",price:130,rating:4,img:require("./zappos_images/seven.jpg")},
        {title:"Adidas",id:8,model:"Ultraboost",gender:"Women",price:200,rating:5,img:require("./zappos_images/eight.jpg")}
    ] || JSON.parse(localStorage.getItem("womenspage")));
    const [cart,setcart]=useState([] || JSON.parse(localStorage.getItem("womenscart")));
    let navigate=useNavigate();
    
    useEffect(()=>{
        localStorage.setItem("womenspage",JSON.stringify(products));
        localStorage.setItem("womenscart",JSON.stringify(cart));
    },[products,cart]);

    function viewpage(itemid,itemindex) {
       
       
        let viewcart=[];
        viewcart.push(products[itemindex]); 
        localStorage.setItem("viewcart",JSON.stringify(viewcart));
        navigate(`/womens/${itemid}`);
        // navigate(`/womens/${itemid}`);
    }
    function addcartpage(itemid) {
        // Implementation for adding item to cart
        // let navigate = useNavigate();
        let getproduct=products.find((v)=>{
            return v.id===itemid;
        });
        let twiceproduct =cart.some((v)=>{
            return v.id===itemid;
        })
        if(twiceproduct){
            alert("Item already in cart");
            navigate("/Addcart");
            return;
        }
        setcart([...cart,{...getproduct,count:1}]);
        
        
    }
   
    return (
        <div>
            <Newnavbar/>
            <div id='salesimg'>
                <img src={require('./zappos_images/sale_img.jpg')} alt="sales" />
            </div>
            <div id='part'>
                <div id='filter'><AlwaysOpenExample /></div>
                <div id='container'>
                       {products.map((v,i)=>{
                            let {title,model,gender,price,rating,img,id}=v;
                            return(
                                <div id='product' key={i}>
                                    <img src={img} onClick={()=>{viewpage(id,i)}} alt={title} />
                                    <div id='color'>
                                        <div>1</div>
                                        <div>2</div>
                                        <div>3</div>
                                        <div>4</div>
                                    </div>
                                    <div style={{fontFamily:"sans-serif",fontWeight:"bold"}}>{title}</div>
                                    <div style={{fontFamily:"sans-serif",fontWeight:"bold"}}>{model}</div>
                                    <div style={{fontFamily:"sans-serif",color:"grey"}}>{gender}</div>
                                    <div style={{color:"red",fontWeight:"bold"}}>${price.toFixed(2)}</div>
                                    <div id='rating'>
                                        <div><IoIosStar /></div>
                                        <div><IoIosStar /></div>
                                        <div><IoIosStar /></div>
                                        <div><IoMdStarOutline/></div>
                                        <div><IoMdStarOutline/></div>
                                    </div>
                                    <button id='cartbtn' onClick={()=>{addcartpage(id)}}
                                        >Add to Cart</button>
                                    
                                    
                                </div>
                            );
                        })}
                </div>
            </div>
        </div>
    );
};


export default Womenpage;
