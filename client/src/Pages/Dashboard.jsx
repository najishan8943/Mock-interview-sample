import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Dashboard = () => {
    const [user, setUser] = useState(null)

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token")

                const response = await axios.get( "http://localhost:3000/api/profile", {
                        headers: {
                          Authorization: `Bearer ${token}`
                        }
                    }
                )
                setUser(response.data.user)
            } catch (error) {
                console.log(error)
            }
        }

        fetchUser() 
    }, []) 

    return (
        <div>
            <h3>User Dashboard</h3>
            {user ? (
                <p>Welcome: {user.email}</p> ) : (<p>Loading...</p> )}
        </div>
    )
}

export default Dashboard