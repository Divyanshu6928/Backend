import axios from 'axios'

const api = axios.create({
    baseURL : 'http://localhost:3000/api/post',
    withCredentials:true
})

export async function getAllFeed(){
    const res = await api.get('/feed')

    console.log(res.data);

    return res.data
}

export async function createPost(imageFile, caption) {
     const formData = new FormData()

     formData.append('image',imageFile)
     formData.append('caption',caption)

     const res = await api.post('/',formData)

     return res.data
}