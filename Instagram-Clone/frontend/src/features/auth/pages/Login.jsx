import React from 'react'
import '../styles/form.scss'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../hook/useAuth'
import Loader from '../../shared/components/Loader'

const Login = () => {

    const {user,loading,handleLogin} = useAuth()
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const handleSubmit = async (e) =>{
        console.log("Login btn clicked");
        
        e.preventDefault();
        await handleLogin(username,password)
        navigate('/')
    } 

    if(loading){
      return <main><Loader/></main>
    }

  return (
    <div>
      <main className='main-form'>
        <div className="form-container">
            <h3 className='form-title'>Login</h3>
            <form onSubmit={handleSubmit}>
                <label htmlFor="txtName">Username</label>
                <input required type="name" placeholder='Enter your username' id="txtName" value={username} onChange={(e)=>setUsername(e.target.value)}/>

                <label htmlFor="txtPassword">Password</label>
                <input required type="password" placeholder='Enter your password' id="txtPassword" value={password} onChange={(e)=>setPassword(e.target.value)}/>

                <button type="submit" >Login</button>
            </form>
        </div>
      </main>
    </div>
  )
}

export default Login
