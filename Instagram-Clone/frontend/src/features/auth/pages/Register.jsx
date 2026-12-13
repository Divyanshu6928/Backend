import React from 'react'
import { useState} from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../hook/useAuth'

const Register = () => {

    const {user,loading,handleRegister} = useAuth()
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [bio, setBio] = useState('')
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        await handleRegister(name,email,username,password,bio)

        navigate('/')
        
    }

    if(loading){
            return <main><h1>Registering User </h1></main>
        }

    return (
    <div>
      <main className='main-form'>
        <div className="form-container">
            <h3 className='form-title'>Register</h3>
            <form onSubmit={handleSubmit}>
                <label htmlFor="txtName">Name</label>
                <input type="name" placeholder='Enter your name' id="txtName" value={name} onChange={(e)=>setName(e.target.value)}/>
                <label htmlFor="txtEmail">Email</label>
                <input type="email" placeholder='Enter your email' id="txtEmail" value={email} onChange={(e)=>setEmail(e.target.value)}/>
                <label htmlFor="txtUsername">Username</label>
                <input type="name" placeholder='Enter your username' id="txtUsername" value={username} onChange={(e)=>setUsername(e.target.value)}/>
                <label htmlFor="txtPassword">Password</label>
                <input type="password" placeholder='Enter your password' id="txtPassword" value={password} onChange={(e)=>setPassword(e.target.value)}/>
                <label htmlFor="txtBio">Bio</label>
                <input type="name" placeholder='Enter your short bio' id="txtBio" value={bio} onChange={(e)=>setBio(e.target.value)}/>
                <button>Register</button>
            </form>
        </div>
      </main>
    </div>
  )
}

export default Register
