import React, { useEffect, useState } from 'react';
// import axios from 'axios';
import { apiaxios } from './apiaxios';
import './mockapi.css';

const Mockapi = () => {
    const [data,setdata]=useState([]);
    const [details,setdetails]=useState({
        name:"",
        email:"",
        phone_no:""
    });const [udetails,setudetails]=useState({
        name:"",
        email:"",
        phone_no:"",
        id:null
    });

    const [show,setshow]=useState(false);
    function getmethod() {
        apiaxios
        .get("https://69d8a5ca0576c9388259be25.mockapi.io/crud")
        .then((res)=>{
            console.log(res.data);
            setdata(res.data);
        })
        .catch((err)=>{
            console.log(err);
        });
    }
    useEffect(()=>{
        getmethod();
    },[show])
    const handle=(e)=>{
        e.preventDefault();
        console.log(e,details);
        if (!details.name ||!details.email ||!details.phone_no) {
            alert("Please fill in all fields");
            return; 
        }
        apiaxios
        .post("https://69d8a5ca0576c9388259be25.mockapi.io/crud",details)
        .then(()=>{
            alert("data added successfully");
            // setdata([...data,details]);
            setshow(!show);  
        })
        .catch((err)=>{
            console.log(err);
        });
        // setshow(true);   
        setdetails({name:"",email:"",phone_no:""});   
        
    }
    function deletefun(itemid) {
         apiaxios
        .delete(`https://69d8a5ca0576c9388259be25.mockapi.io/crud/${itemid}`)
        .then(()=>{
            alert("data deleted successfully");
            // setdata([...data,details]);
            setshow(!show);  
        })
        .catch((err)=>{
            console.log(err);
        });
    }
    function editfun(item) {
        setudetails({...udetails,...item});
    }
    const uhandle=(e)=>{
        e.preventDefault();
        console.log(e,udetails);
        if (!udetails.name ||!udetails.email ||!udetails.phone_no) {
            alert("Please fill in all fields");
            return; 
        }
        apiaxios
        .put(`https://69d8a5ca0576c9388259be25.mockapi.io/crud/${udetails.id}`,udetails)
        .then(()=>{
            alert("data updated successfully");
            // setdata([...data,details]);
            setshow(!show);  
        })
        .catch((err)=>{
            console.log(err);
        });
        // setshow(true);   
        setudetails({name:"",email:"",phone_no:""});   
        
    }
    return (
        <div>
            <h1>Mock API</h1>
            <form onSubmit={handle}>
                <input type="text" 
                value={details.name} 
                onChange={(e)=>{setdetails({...details,name:e.target.value})}} 
                placeholder='name' /><br/><br/>
                <input type="email" 
                value={details.email} 
                onChange={(e)=>{setdetails({...details,email:e.target.value})}} 
                placeholder='email' /><br/><br/>
                <input type="number" 
                value={details.phone_no} 
                onChange={(e)=>{setdetails({...details,phone_no:e.target.value})}} 
                placeholder='phone number' /><br/><br/>
                <button>submit</button><br/><br/>
            </form>
            <table>
                <thead>
                    <tr>
                        <th>s.no</th>
                        <th>name</th>
                        <th>email</th>
                        <th>phone number</th>
                        <th>action                          
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {data.length ===0?
                    (<><tr><td colSpan={5}>data not found</td></tr></>):
                    (<>{data.map((v,i)=>{
                        let {name,email,phone_no,id}=v;
                        return(
                            <tr key={i}>
                                <th>{i+1}</th>
                                <th>{name}</th>
                                <th>{email}</th>
                                <th>{phone_no}</th>
                                <th>
                                    <button onClick={()=>{editfun(v)}}>edit</button>&nbsp;&nbsp;&nbsp;
                                    <button onClick={()=>{deletefun(id)}}>delete</button>                          
                                </th>
                            </tr>
                        );
                    })}</>)}
                </tbody>
            </table>
            <br/><br/><br/>
            <form onSubmit={uhandle}>
                <input type="text" 
                value={udetails.name} 
                onChange={(e)=>{setudetails({...udetails,name:e.target.value})}} 
                placeholder='name' /><br/><br/>
                <input type="email" 
                value={udetails.email} 
                onChange={(e)=>{setudetails({...udetails,email:e.target.value})}} 
                placeholder='email' /><br/><br/>
                <input type="number" 
                value={udetails.phone_no} 
                onChange={(e)=>{setudetails({...udetails,phone_no:e.target.value})}} 
                placeholder='phone number' /><br/><br/>
                <button>submit</button><br/><br/>
            </form>
        </div>
    );
}

export default Mockapi;
