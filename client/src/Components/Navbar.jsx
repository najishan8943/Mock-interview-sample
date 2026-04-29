import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
    const navigate = useNavigate()

    const logout = () =>{
        localStorage.removeItem("token")
        navigate("/")
    }
  return (
<nav>
    <Link to="/">Login</Link> 
    <Link to="/register">Register</Link> 
     <button onClick={logout}>Logut</button>
</nav>
  )
}

export default Navbar