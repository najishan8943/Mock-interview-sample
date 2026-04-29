import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios  from 'axios'

const Login = () => {

    const [email, setEmail]= useState("")
    const [password, setPassword]= useState("")
    const navigate = useNavigate()

    const handleLogin = async (e) =>{
        e.preventDefault()
    

    if(!email || !password){
        alert("All fields required")
        return
    }

    try{
       const response =  await axios.post('http://localhost:3000/api/loginuser',{
            email,
            password
        })
        localStorage.setItem("token", response.data.token)
        navigate('/dashboard')
        alert("Login success")
    } catch(error){
        alert("An error is occured")
    }
}
  return (
    <div>
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
            <input  type='email' placeholder='enter your email' value={email} onChange={(e)=> setEmail(e.target.value)}/>
            <br />
             <input  type='password' placeholder='enter your password' value={password} onChange={(e)=> setPassword(e.target.value)}/>
             <br />
             <button type='submit'>Login</button>
        </form>


    </div>
  )
}

export default Login