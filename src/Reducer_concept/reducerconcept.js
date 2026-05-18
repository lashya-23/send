import React, { useEffect, useState } from 'react';
import { useReducer } from 'react';
import './reducer.css';
function reducerFun(state,action) {
      console.log(state,action);
    switch(action.type)
    {
        case "inc":
            return {...state,count:state.count+1};
        case "dec":
            return {...state,count:state.count-1};
        case "del":
            let studentid=action.payload;
            let filterdata=state.studentDetails.filter((v,i)=>{
                return v.id !==studentid;
            });
            // console.log(filterdata);
            
            return {...state,studentDetails:[...filterdata]};
        case "edit":
             let studentdata=action.payload;           
                                            
            return {...state,studentDetails:[...studentdata]};        
        case "add":
            return {...state,studentDetails:[...state.studentDetails,{...action.payload,id:Date.now()}]};    
        default:
            return state;        
    }

    
}

const Reducerconcept = () => {
    
    
    const [details,setdetails]=useState({
        name:"",
        email:"",});
    const [udetails,setudetails]=useState({
        name:"",
        email:"",});    
    const [show,setshow]=useState(false);    
    const [state,dispatch] = useReducer(reducerFun,
        {count:0,studentDetails:JSON.parse(localStorage.getItem("reducerdata"))||[]});
    
    const handle=(e)=>{
        e.preventDefault();
        // console.log("form");
        if (!details.name ||!details.email) {
            alert("Please fill in all fields");
            return; 
        }        
        
        dispatch({type:"add",payload:details});
        setdetails({name:"",email:""});
        
    }
    const Uhandle=(e)=>{
        e.preventDefault();
        // console.log("form");
        if (!udetails.name ||!udetails.email) {
            alert("Please fill in all fields");
            return; 
        }
        let updatedata=state.studentDetails.map((item)=>{
                return item.id===udetails.id?({...item,...udetails}):item;
            });
            setshow(false);
        dispatch({type:"edit",payload:updatedata});    
            
        
        
        setudetails({name:"",email:""});
        
    }
    function deletefun(stuid) {
        dispatch({type:"del",payload:stuid});

    }
    function editfun(stuobject) {
        setshow(true);
        setudetails({...udetails,...stuobject});
        
    }
    useEffect(()=>{
        console.log(state.studentDetails);
        localStorage.setItem("reducerdata",JSON.stringify(state.studentDetails));
        
    },[state.studentDetails])
    return (
        <div>
            <form onSubmit={handle}>
                <input type="text"
                 value={details.name}
                 onChange={(e)=>{setdetails({...details,name:e.target.value})}}
                  placeholder='Enter name' /><br/><br/>
                <input type="email"
                 value={details.email}
                 onChange={(e)=>{setdetails({...details,email:e.target.value})}}
                  placeholder='Enter email' /><br/><br/>
                <button type='submit'>Submit</button>
            </form>
            <br/>
           {state.count}
           <br/>
           <button onClick={()=>{dispatch({type:"inc",payload:[]})}}>+</button>
           &nbsp;&nbsp;&nbsp;
           <button onClick={()=>{dispatch({type:"dec",payload:[]})}}>-</button>
           <br/>
            <br/>
            <br/>
            <h1>Student Details</h1>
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
                               {state.studentDetails.length===0?
                               <>
                               <tr>
                                    <td colSpan={4}>Data not found</td>
                               </tr>
                               </>:
                               <>
                               
                                {state.studentDetails && state.studentDetails.map((v,i)=>{
                                    let {name,email,id}=v;
                                    return(
                                <tr key={i}>
                                    <th>{id}</th>
                                    <th>{name}</th>
                                    <th>{email}</th>
                                    
                                    <th>
                                        <button onClick={()=>{deletefun(id)}}>Delete</button>&nbsp;&nbsp;&nbsp;
                                        <button onClick={()=>{editfun(v)}}>Edit</button>
                                    </th>
                                </tr>
                                    );
                                })}
                               
                               </>}
                            </tbody>
                        </table>
                        <br/>
                        <br/>
            {show && <><form onSubmit={Uhandle}>
                <input type="text"
                 value={udetails.name}
                 onChange={(e)=>{setudetails({...udetails,name:e.target.value})}}
                  placeholder='Enter name' /><br/><br/>
                <input type="email"
                 value={udetails.email}
                 onChange={(e)=>{setudetails({...udetails,email:e.target.value})}}
                  placeholder='Enter email' /><br/><br/>
                <button type='submit'>Submit</button>
            </form></>}
        </div>
    );
}

export default Reducerconcept;
