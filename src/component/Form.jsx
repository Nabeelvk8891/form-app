import React, { useState } from 'react'
import './Form.css'

const Form = () => {

 const [formValue,setformValue] = useState({name:"", email:"", password: ""})

 const [errors,setErrors] = useState({}) 

 const handleChange = (e) => {
  const {name,value} = e.target
    setformValue({
      ...formValue,
      [name]:value
    })
 }

  const validate = () => {
    const newErrors = {};


    if (!formValue.name.trim()) {
      newErrors.name = "Name is required";
    }


    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!formValue.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailPattern.test(formValue.email)) {
      newErrors.email = "Enter a valid email";
    }


    if (!formValue.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formValue.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

    const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Form submitted successfully!");
      setformValue({ name: "", email: "", password: "" });
      setErrors({});
    }
  };
 
 

  return (
    <>

    <div className='form-container'>
      <h2>Log-In</h2>
    <form className='Form' onSubmit={handleSubmit}>
      <div className='input-container'>
        <label>Username:</label>
        <input type="text"
         name="name" 
         value={formValue.name}
         onChange={handleChange}
         />
      </div>
         {errors.name && <div style={{ color: "red" }}>{errors.name}</div>}

      <div className='input-container'>
        <label>Email: </label>
        <input type="email"
         name="email" 
         value={formValue.email}
         onChange={handleChange}

         />
      </div>
         {errors.email && <div style={{ color: "red" }}>{errors.email}</div>}

      <div className='input-container'>
        <label>Password:</label>
        <input type="password"
         name="password" 
         value={formValue.password}
         onChange={handleChange}

         />
      </div>
         {errors.password && <div style={{ color: "red" }}>{errors.password}</div>}

      <button type="submit">Submit</button>
    </form>
    </div>
    </>
  )
}

export default Form