import React, { useEffect } from 'react'
import Nav from '../../shared/components/Nav'
import '../styles/feed.scss'
import Post from '../components/Post'
import {usePost} from '../hook/usePost'

const Feed = () => {

  const {loading, feed, handlegetFeed} = usePost()

  useEffect(()=>{
    handlegetFeed()
    // console.log(handlegetFeed);
    
  },[])

  
  return (
    <div>
        <Nav/>
      <main>
        {feed.map(post => {
            return (
                <Post 
                    key={post._id}
                    user={post.user}
                    post={post}
                    loading={loading}
                />
            )
        })}
      </main>
    </div>
  )
}

export default Feed
