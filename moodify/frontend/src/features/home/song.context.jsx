import { createContext, useState } from "react";

export const SongContext = createContext()

export const SongContextProvider = ({children})=>{
    const [song,setSong] = useState({
        "title": "Jatt Mehkma (RiskyjaTT.CoM)",
        "songUrl": "https://ik.imagekit.io/ozdackfq4/backend/moodify/songs/Jatt_Mehkma__RiskyjaTT.CoM__8J59cX8HI.mp3",
        "posterUrl": "https://ik.imagekit.io/ozdackfq4/backend/moodify/posters/Jatt_Mehkma__RiskyjaTT.CoM__-yX7rd8t3.jpeg",
        "mood": "happy",
    })
    const [loading,setLoading] = useState(false)
    const [playlist, setPlaylist] = useState([]);

    return(
        <SongContext.Provider value={{song,setSong,loading,setLoading,playlist,setPlaylist}}>
            {children}
        </SongContext.Provider>
    )
}