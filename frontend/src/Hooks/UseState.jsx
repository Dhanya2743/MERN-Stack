import React, { useState } from 'react'

const UseState = () => {
    const [count,setCount]=useState(0);
    const [value,setValue]=useState(""); //String


    const handledecrement= ()=> {
        setCount(count-1);
    }
    const handlereset= ()=> {
        setCount(0);
    }
    const handleincrement= ()=> {
        setCount(count+1);
        }
         
    
  return (
    <div>
        <h1>String Value:{value}</h1>
        <input type="text" onChange={(e)=>setValue(e.target.value)} placeholder='enter the value:'/> {/*String*/}
        <br></br>
        <br></br>
      <h1>{count}</h1>
      <button onClick={handleincrement}>Increment</button>
      <button onClick={handlereset}>Reset</button>
      <button onClick={handledecrement}>Decrement</button>
        
    </div>
  )
}

export default UseState
