import React, { useState } from 'react';
import axios from 'axios';

const Useeffecthook = () => {
    // const [num,setnum]=useState(0);
    const [userdata,setuserdata]=useState([]);
   function getdata() {
         axios.get('https://jsonplaceholder.typicode.com/posts')
    .then((res)=>{
        console.log(res.data);
        setuserdata(res.data);

    }).catch((err)=>{
        console.log(err);
    });
   }
   
    return (
        <div>
            <h1>Use Effect Hook</h1>
            <button onClick={getdata}>Get Data</button>
            {userdata.map((item) => (
                <div key={item.id}>
                    <h2>{item.title}</h2>
                    <p>{item.body}</p>
                </div>
            ))}
        </div>
    );
}

export default Useeffecthook;
