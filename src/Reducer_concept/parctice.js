import React, { useEffect, useReducer, useState } from "react";
import './reducer.css';
function reducingFunction(state,action) {
    console.log(state,action);
    
    switch(action.type)
    {
        case "inc":
            return {...state,count:state.count+1};
        case "dec":
            return {...state,count:state.count-1};
        case "Del":
            let studentid=action.payload;
            let filterdata=state.studetails.filter((v)=>{
                return v.id !== studentid;
            });
            return {...state,studetails:{...filterdata}};    
        case "add":
            console.log(state,action.payload);            
            return {...state,studetails:[...state.studetails,{...action.payload,id:Date.now()}]};    
        default:
            return state;    
    }
}
function ReducerFun() {
    const [details,setdetails]=useState({name:"",email:""});
    const [state, dispatch] = useReducer(reducingFunction,
         {count:0,studetails:JSON.parse(localStorage.getItem("practicereducer"))||[]});

const handleFun=(event)=>{
    event.preventDefault();
    // console.log(event);
    if (!details.name || !details.email) {
        alert("Please fill in all fields");
        return;
    }
    dispatch({type:"add",payload:details});
    setdetails({name:"",email:""});
    
}
function deleteFun(stuid) {
    
    dispatch({type:"Del",payload:stuid});
}    
    
useEffect(()=>{
    localStorage.setItem("practicereducer",JSON.stringify(state.studetails));
    },[state.studetails])
    return (
        <div>
            <h1>Reducer Function</h1>
            <form onSubmit={handleFun}>
                <input type="text" 
                 value={details.name} 
                 onChange={(e)=>{setdetails({...details,name:e.target.value})}}
                 placeholder="Enter name" /><br/><br/>
                <input type="email" 
                value={details.email}
                onChange={(e)=>{setdetails({...details,email:e.target.value})}}
                placeholder="Enter email"  /><br/><br/>
                <button type="submit">Submit</button>
            </form><br/>
            <h2>count: {state.count}</h2>
            <button 
            onClick={()=>{dispatch({type:"inc",payload:{}})}}>+</button>&nbsp;&nbsp;&nbsp;
            
            <button onClick={()=>{dispatch({type:"dec",payload:{}})}}>-</button>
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
                    {state.studetails.length === 0 ? (
                      <><tr>
                        <td colSpan={4}>Data not found</td>
                      </tr></>
                    ) : (
                      <>{state.studetails && state.studetails.map((v,i)=>{
                        let {name,email,id}=v;
                        return(
                          <tr key={i}>
                            <td>{id}</td>
                            <td>{name}</td>
                            <td>{email}</td>
                            <td>
                              <button onClick={()=>{deleteFun(id)}}>Delete</button>&nbsp;&nbsp;&nbsp;
                              {/* <button onClick={()=>{editFun(v)}}>Edit</button> */}
                            </td>
                          </tr>
                        );
                      })}</>
                    )}
                  </tbody>
            </table>
        </div>
    );
}
export default ReducerFun; 