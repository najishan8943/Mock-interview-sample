import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios  from 'axios'

const Register = () => {

    const [email, setEmail]= useState("")
    const [password, setPassword]= useState("")
    const navigate = useNavigate()

    const handleRegister = async (e) =>{
        e.preventDefault()
    

    if(!email || !password){
        alert("All fields required")
        return
    }

    try{
        await axios.post('http://localhost:3000/api/registeruser',{
            email,
            password
        })
        alert("Registration success")
        navigate('/')
    } catch(error){
        alert("An error is occured")
    }
}
  return (
    <div>
        <h2>Register</h2>
        <form onSubmit={handleRegister}>
            <input  type='email' placeholder='enter your email' value={email} onChange={(e)=> setEmail(e.target.value)}/>
            <br />
             <input  type='password' placeholder='enter your password' value={password} onChange={(e)=> setPassword(e.target.value)}/>
             <br />
             <button type='submit'>Register</button>
        </form>


    </div>
  )
}

export default Register