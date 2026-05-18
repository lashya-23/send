import React, { useEffect, useState } from "react";
import "./formdata.css";
import { FaTrash } from "react-icons/fa6";
import { FaUserEdit } from "react-icons/fa";
// import { Link,useNavigate } from 'react-router-dom';
function FormData() {
    const [name,setname]=useState("");
    const [email,setemail]=useState("");
    const [data,setdata]=useState(JSON.parse(localStorage.getItem("formdata"))||[]);
    const [udetails,setudetails]=useState({
        name:"",
        email:"",
    });
    const [show,setshow]=useState(false);
    const handle=(e)=>{
        e.preventDefault();
        // console.log("form");
        if (!name || !email) {
            alert("Please fill in all fields");
            return;
        }
        let details={name,email};
        setdata([...data,{...details,id:data.length+1}]);
         console.log(details);
         setname("");
         setemail("");
        
    }
    const Uhandle=(e)=>{
        e.preventDefault();
        // console.log("form");
        if (!udetails.name || !udetails.email) {
            alert("Please fill in all fields");
            return;
        }             
          console.log(udetails);
        let updateddata=data.map((item)=>{
            return item.id===udetails.id?({...item,...udetails}):item;
        }); 
        setshow(false);
        setdata(updateddata);
        setudetails({...udetails,name:"",email:""}); 
         
        
    }
  console.log(data);
  function deletefun(itemid) {
    console.log(itemid);
    let filterdata=data.filter((v)=>{
        return v.id !==itemid;
    });
    setdata(filterdata);
    
  }
  function editfun(userobject) {
    //  console.log(userobject);
     setudetails({...udetails,...userobject});
     setshow(true);
   
    
  }
  useEffect(()=>{
    localStorage.setItem("formdata",JSON.stringify(data));
  },[data])

//   let navigate=useNavigate(); 

    // function nextpage() {
        // navigate('/setstate');
//   }

    
    return (
        <div>
            <h1>Form data collection</h1>
            <form onSubmit={handle}>
                <input type="text" 
                placeholder="Enter your name"
                value={name} 
                onChange={(e)=>{
                setname(e.target.value)
                }}/><br /><br/>
                <input type="email" 
                placeholder="Enter your email"
                value={email}
                onChange={(e)=>{
                setemail(e.target.value)
                }} /><br /><br/>

                <button type="submit">Submit</button>
            </form>
            <br/>
            <br/>
            <br/>
            <table>
                <thead>
                    <tr>
                        <th>S.no</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {data.length===0?
                    <>
                    <tr>
                        <td colSpan={4}>Data not found</td></tr>
                        </>:
                        <>
                        {data&&data.map((v,i)=>{
                            let {name,email,id}=v
                            return(
                                <tr key={i}>
                                    <th>{id}</th>
                                    <th>{name}</th>
                                    <th>{email}</th>
                                    <th>
                                        <button onClick={()=>{editfun(v)}}><FaUserEdit /> </button>
                                        &nbsp;&nbsp;&nbsp;
                                        <button onClick={()=>{deletefun(id);}}><FaTrash/></button>
                                    </th>
                                </tr>
                            );
                        })}</>}
                </tbody>
            </table>
            <br/>
            <br/>
            <br/>
           {show && <>
            <form onSubmit={Uhandle}>
                <input type="text" 
                placeholder="Enter your name"
                value={udetails.name} 
                onChange={(e)=>{
                setudetails({...udetails,name:e.target.value})
                }}/><br /><br/>
                <input type="email" 
                placeholder="Enter your email"
                value={udetails.email}
                onChange={(e)=>{
                setudetails({...udetails,email:e.target.value})
                }} /><br /><br/>

                <button type="submit">Submit</button>
            </form></>}
            <br/>
            <br/>
            {/* <Link to="/effect">Effect page</Link> */}
            <br/>
            <br/>
            <br/>
            {/* <button onClick={()=>{nextpage()}}>move to setstate</button> */}
        </div>
    );
}
export default FormData;