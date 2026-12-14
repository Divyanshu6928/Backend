import React,{useState} from 'react'
import FormGroup from '../components/FormGroup'
import '../styles/form.scss'
import {Link, useNavigate} from 'react-router'
import { useAuth } from '../hook/useAuth'
import { Navigate } from 'react-router'
import Loader from '../../shared/components/Loader'

const Login = () => {

  const [identifier,setIdentifier] = useState('')
  const [password,setPassword] = useState('')
  const {loading,handleLogin} = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(e){
    e.preventDefault()
    handleLogin({identifier,password})
    navigate('/')

  }

  if(loading){
    return <Loader/>
  }

  return (
    <div className='login-container'>
      <div className="login-box">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
            <FormGroup label="txtId" type="text" placeholder="Enter email or username" labelTitle="Email/Username" value={identifier} onChange={(e)=>setIdentifier(e.target.value)}/>
            <FormGroup label="txtPassword" type="password" placeholder="Enter password" labelTitle="Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <button type='submit'>Login</button>
            <p className='bottom-text'>Don't Have an Account?<Link to='/register'>Register here</Link></p>
        </form>
      </div>
    </div>
  )
}

export default Login
