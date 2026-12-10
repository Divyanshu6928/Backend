import React from 'react'
import '../styles/form.scss'
import { useState } from 'react'
import axios from 'axios'

const Login = () => {

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = (e) =>{
        console.log("Login btn clicked");
        
        e.preventDefault();

        axios.post('http://localhost:3000/api/auth/login',{
            username,
            password
        },{withCredentials:true})
        .then(res=>{
            console.log(res.data);
            
        })
    } 

  return (
    <div>
      <main>
        <div className="form-container">
            <h3 className='form-title'>Login</h3>
            <form onSubmit={handleSubmit}>
                <label htmlFor="txtName">Username</label>
                <input type="name" placeholder='Enter your username' id="txtName" value={username} onChange={(e)=>setUsername(e.target.value)}/>
                <label htmlFor="txtPassword">Password</label>
                <input type="password" placeholder='Enter your password' id="txtPassword" value={password} onChange={(e)=>setPassword(e.target.value)}/>
                <button type="submit" >Login</button>
            </form>
        </div>
      </main>
    </div>
  )
}

export default Login
