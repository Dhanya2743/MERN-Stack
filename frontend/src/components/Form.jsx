import React, {useState} from 'react'

const Form = () => {
    const[formData,setFormData]=useState({
        name:"",
        email:"",
        password:""
    })
     function handleChange(e){
        setFormData({ ...formData,[e.target.name]:e.target.value
        })
     }
     function handleSubmit(e){ 
         console.log(formData)
     }
  return (
    <div>Form 
    <form> 
        <label>name:</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange}/> 
        <br/>
        <label>email:</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange}/>
        <br/>
        <label>password:</label>
        <input type="password" name="password" value={formData.password} onChange={handleChange}/>
        <br/>
        <button type="submit" onClick={handleSubmit}>Submit</button>
    </form>
    </div>
  )
}

export default Form
