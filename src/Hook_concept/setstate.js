import React, { useState } from "react";
function HookConcept() {
    
  const  [Num,setNum]=useState(20);
  const [name,setname]=useState("one@example.com");
  const [data,setdata]=useState([
     {id:1,title:"one",price:200},
     {id:2,title:"two",price:300},
     {id:3,title:"three",price:400},
     {id:4,title:"four",price:500}
    
  ]);
  const [details,setdetails]=useState([
    {model:"scooty",mrp:23423},
    {model:"bike",mrp:2353434}])
//   console.log(name);
//    console.log(data);

  function value() {
     setNum(Num + 1);
    setname("lashya@gmail.com");
  }
    
    return(
        <><div>
        <h1>{Num}</h1>
        <h2>{name}</h2>
        <button onClick={() => { value(); } }>click</button>
        <div>{data.map((v, i) => {
          let { title, price } = v;
          return (
            <div key={i}>
              <div id="array">
                <div>{title}</div>
                <div>{price}</div>
                <button>click</button>
              </div>
            </div>
          );
        })}

        </div>
        <div>{details.map((v, i) => {
          let { model, mrp } = v;
          return (
            <div key={i}>
              <div>
                {details.length===0?<>data not found</>:<>{model} - {mrp}</>}
              </div>
                
            </div>
          );
        })}
        </div>


      </div><StateManagement num={Num} name={name} /></>
        

    );
}
function StateManagement(props) {
  
  return(
    <div>
      <h2>State Management {props.num} - {props.name}</h2>
    </div>
  );
}
export default HookConcept;