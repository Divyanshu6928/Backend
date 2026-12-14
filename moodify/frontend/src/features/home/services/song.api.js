import axios from 'axios'

const api = axios.create({
    baseURL:`${import.meta.env.VITE_API_URL}/api/song`,
    withCredentials:true
})

export async function getSong({mood}){
    const response = await api.get('/?mood='+mood)
    return response.data

}

export async function getAllSong(){
    const response = await api.get('/all-song')
    return response.data
}