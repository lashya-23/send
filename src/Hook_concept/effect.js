import React, { useEffect, useState } from 'react';

const Effect = () => {
    const [num,setnum]=useState(10);
   
     useEffect(()=>{
        setTimeout(()=>{
            setnum(num+1);
        },1000)
     });
    //  useEffect(()=>{setnum(num+1)},[num]);
    return (
        <div>
          {num} times useEffect called 
        </div>
    );
}

export default Effect;
