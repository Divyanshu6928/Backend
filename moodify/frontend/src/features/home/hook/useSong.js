import { useContext } from "react";
import { SongContext } from "../song.context";
import { getSong , getAllSong } from "../services/song.api";

export function useSong(){
    const context = useContext(SongContext)
    const {song,setSong,loading,setLoading,playlist,setPlaylist} = context

        async function handleAllSong(){
            setLoading(true)
            const data = await getAllSong()
            setPlaylist(data.song)
            setLoading(false)
        }

        async function handleGetSong({mood}){
            setLoading(true)
            try {
                const data = await getSong({mood})
                setPlaylist(data.song)
                return data.song
            } finally {
                setLoading(false)
            }
        }

    

    function handleSelectSong(selectedSong) {
        setSong(selectedSong);
    }

    return({
        handleGetSong,loading,song,playlist,handleSelectSong,handleAllSong
    })

}