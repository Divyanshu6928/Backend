import React from 'react'
import '../styles/createPost.scss'
import { useState,useRef } from 'react'
import { usePost } from '../hook/usePost'
import Loader from '../../shared/components/Loader'
import {useNavigate} from 'react-router'

const CreatePost = () => {

    const [caption,setCaption] = useState('')
    const postImageField = useRef(null)
    const {loading,handleCreatePost} = usePost()
    const navigate = useNavigate()

    const handleSubmit = async (e) =>{
        e.preventDefault()
        const file = postImageField.current.files[0]
        await handleCreatePost(file,caption)
        navigate('/')
    }

    if(loading){
        return <main><Loader/></main>
    }
    console.log("CreatePost component rendered");
  return (
    <main className='create-post-page' >
        <div className="form-container">
            <h1>Create </h1>
            <form onSubmit={handleSubmit}>
                <label className='post-image-label' htmlFor="postImage">Select image</label>
                <input ref={postImageField} hidden type="file" name='postImage' id='postImage' />
                <input
                    value={caption}
                    onChange={(e) => { setCaption(e.target.value) }}
                    type="text" name='caption' id='caption' placeholder='Enter Caption' />
                <button className='button primary-button'>Create post</button>
            </form>
        </div>
    </main>
  )
}

export default CreatePost
