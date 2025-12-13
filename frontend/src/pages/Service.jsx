import React, { useState }  from 'react'

const Service = () => {
    const [show,setShow]=useState(true);
    const toggleShow=()=>{
        setShow(show==true?false:true)
    }
  return (
    <div>
      <button onClick={toggleShow}> {show ? "Hide" : "Show"}</button>
      {show && <p>This is Service Page</p>}
      
           
    </div>
  )
}

export default Service
