import axios from 'axios'
import { useEffect } from 'react'

const api = axios.create({
    baseURL : `${import.meta.env.VITE_API_URL}/api/auth`,
    withCredentials : true
})

export async function register({name,username,email,password}){
    const response = await api.post('/register',{
        name,username,email,password
    })

    return response.data
}

export async function login({identifier,password}){
    const response = await api.post('/login',{
        identifier,password
    })

    return response.data
}

export async function getMe(){
    const response = await api.get('/get-me')
    return response.data
}


export async function logOut(){
    const response = await api.get('/logout')
    return response.data
}

