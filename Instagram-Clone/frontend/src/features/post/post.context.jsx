import { createContext, useState } from "react";

export const PostContext = createContext()


export const PostContextProvider = ({children}) => {
    const [loading, setLoading] = useState(false)
    const [feed, setFeed] = useState([])
    const [post, setPost] = useState('')

    return(
        <PostContext.Provider value={{loading,setLoading,feed,setFeed,post,setPost}}>
            {children}
        </PostContext.Provider>
    )
}