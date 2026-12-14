
import React from 'react'
import { useSong } from '../hook/useSong'
import '../styles/playlist.scss'

const Playlist = () => {

    const {
        playlist,
        song,
        handleSelectSong,
        loading
    } = useSong()

    if (loading) {
        return (
            <div className="playlist-container">
                <h2>Finding your music...</h2>
                <p>Preparing your mood-based playlist.</p>
            </div>
        )
    }

    return (
        <div className="playlist-container">

            <div className="playlist-header">
                <div>
                    <span className="playlist-subtitle">
                        YOUR MOOD, YOUR MUSIC
                    </span>

                    <h2>Made for your mood</h2>
                </div>

                <span className="song-count">
                    {playlist.length} Songs
                </span>
            </div>

            {playlist.length === 0 ? (

                <div className="empty-playlist">
                    <span>♫</span>
                    <h3>Your playlist is empty</h3>
                    <p>Detect your expression to discover songs.</p>
                </div>

            ) : (

                <div className="playlist-songs">

                    {playlist.map((item, index) => {

                        const isActive =
                            song?.songUrl === item.songUrl

                        return (
                            <div
                                key={item._id || item.songUrl}
                                className={`playlist-item ${
                                    isActive ? 'active' : ''
                                }`}
                                onClick={() => handleSelectSong(item)}
                            >

                                <span className="song-index">
                                    {isActive ? '♫' : index + 1}
                                </span>

                                <img
                                    src={item.posterUrl}
                                    alt={item.title}
                                    className="playlist-poster"
                                />

                                <div className="playlist-song-details">
                                    <h4>{item.title}</h4>
                                    <span>{item.mood}</span>
                                </div>

                                <button
                                    className="playlist-play-btn"
                                    aria-label={`Play ${item.title}`}
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        handleSelectSong(item)
                                    }}
                                >
                                    {isActive ? '▶' : '▷'}
                                </button>

                            </div>
                        )
                    })}

                </div>
            )}

        </div>
    )
}

export default Playlist
