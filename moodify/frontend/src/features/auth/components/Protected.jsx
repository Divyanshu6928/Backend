import React from 'react'
import { useAuth } from '../hook/useAuth'
import {Navigate, useNavigate} from 'react-router'
import Loader from '../../shared/components/Loader'


const Protected = ({children}) => {
    const {user,loading} = useAuth()
    const navigate = useNavigate()

    if(loading){
        return <Loader/>
    }

    if(!user && !loading){
        return <Navigate to='/login'/>
    }


  return children
}

export default Protected
