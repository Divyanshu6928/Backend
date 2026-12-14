import React,{useState} from 'react'
import FormGroup from '../components/FormGroup'
import { Link } from 'react-router'
import '../styles/form.scss'
import { useAuth } from '../hook/useAuth'
import { useNavigate } from 'react-router'
import Loader from '../../shared/components/Loader'



const Register = () => {

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const {loading,handleRegister} = useAuth()
    const navigate = useNavigate()

    async function handleSubmit(e){
        e.preventDefault()
        await handleRegister({name,username,email,password})
        navigate('/')
    }

    if(loading){
        return <Loader/>
    }
    
    return (
     <div className='login-container'>
      <div className="login-box">
        <h2>Register</h2>
        <form onSubmit={handleSubmit}>
            <FormGroup label="txtName" type="name" placeholder="Enter your name" labelTitle="Name" value={name} onChange={(e)=>setName(e.target.value)}/>
            <FormGroup label="txtEmail" type="email" placeholder="Enter your email" labelTitle="Email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <FormGroup label="txtUsername" type="text" placeholder="Enter username" labelTitle="Username" value={username} onChange={(e)=>setUsername(e.target.value)}/>
            <FormGroup label="txtPassword" type="password" placeholder="Enter password" labelTitle="Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <button type='submit'>Register</button>
            <p className='bottom-text'>Already Have an Account?<Link to='/login'>Login here</Link></p>
        </form>
      </div>
    </div>
  )
}

export default Register
