
import React from 'react'
import FaceExpression from '../../Expression/components/FaceExpression'
import Player from '../components/Player'
import Playlist from '../components/Playlist'
import { useSong } from '../hook/useSong'
import '../styles/home.scss'

const Home = () => {

    const { handleGetSong,handleAllSong } = useSong()

    const handleExpression = async (expression) => {
      console.log(expression);
      
        try {
            if(expression==='neutral'){
              await handleAllSong()
            }
            else{

              await handleGetSong({ mood: expression })
            }
        } catch (error) {
            console.error('Failed to fetch playlist:', error)
        }
    }

    return (
        <>
            <main className="home-container">

                <section className="expression-section">
                    <FaceExpression
                        onClick={handleExpression}
                    />
                </section>

                <section className="playlist-section">
                    <Playlist />
                </section>

            </main>

            <Player />
        </>
    )
}

export default Home
