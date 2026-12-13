import axios from 'axios'

const api = axios.create({
    baseURL : "http://localhost:3000/api/auth",
    withCredentials : true
})

export async function login(username,password){
    const res = await api.post('/login',{
        username,password
    })

    return res.data
}

export async function register(name,email,username,password,bio,profileImg){
    const res = await api.post('/register',{
        name,username,email,password,bio,profileImg
    })

    return res.data
}

export async function profile(){
    const res = await api.get('/get-me')
    return res.data
}

