
import React, { useRef, useState, useEffect } from 'react'
import { useSong } from '../hook/useSong'
import '../styles/player.scss'

const Player = () => {

    const { song, playlist, handleSelectSong } = useSong()

    const audioRef = useRef(null)
    const shouldAutoPlay = useRef(false)

    const [isPlaying, setIsPlaying] = useState(false)
    const [currentTime, setCurrentTime] = useState(0)
    const [duration, setDuration] = useState(0)
    const [speed, setSpeed] = useState(1)
    const [volume, setVolume] = useState(1)
    const [isMuted, setIsMuted] = useState(false)

    // Format time
    const formatTime = (time) => {
        if (!Number.isFinite(time)) return '0:00'

        const minutes = Math.floor(time / 60)
        const seconds = Math.floor(time % 60)

        return `${minutes}:${String(seconds).padStart(2, '0')}`
    }

    // Play / Pause
    const togglePlay = async () => {
        const audio = audioRef.current
        if (!audio) return

        if (audio.paused) {
            try {
                await audio.play()
            } catch (error) {
                console.error('Unable to play song:', error)
            }
        } else {
            audio.pause()
        }
    }

    // Find current song index
    const getCurrentIndex = () => {
        return playlist.findIndex(
            item => item.songUrl === song?.songUrl
        )
    }

    // Select another song
    const changeSong = (selectedSong) => {
        if (!selectedSong) return

        shouldAutoPlay.current = true
        handleSelectSong(selectedSong)
    }

    // Next song
    const handleNext = () => {
        if (!playlist?.length) return

        const currentIndex = getCurrentIndex()
        const nextIndex = currentIndex + 1

        if (nextIndex < playlist.length) {
            changeSong(playlist[nextIndex])
        }
    }

    // Previous song
    const handlePrevious = () => {
        if (!playlist?.length) return

        const currentIndex = getCurrentIndex()

        // If song has played for more than 3 seconds,
        // restart the current song instead.
        if (audioRef.current && audioRef.current.currentTime > 3) {
            audioRef.current.currentTime = 0
            return
        }

        const previousIndex = currentIndex - 1

        if (previousIndex >= 0) {
            changeSong(playlist[previousIndex])
        }
    }

    // Forward 5 seconds
    const forward = () => {
        const audio = audioRef.current
        if (!audio) return

        audio.currentTime = Math.min(
            audio.currentTime + 5,
            audio.duration || audio.currentTime + 5
        )
    }

    // Backward 5 seconds
    const backward = () => {
        const audio = audioRef.current
        if (!audio) return

        audio.currentTime = Math.max(audio.currentTime - 5, 0)
    }

    // Seek
    const handleSeek = (e) => {
        const time = Number(e.target.value)

        if (audioRef.current) {
            audioRef.current.currentTime = time
            setCurrentTime(time)
        }
    }

    // Playback speed
    const handleSpeedChange = (e) => {
        const newSpeed = Number(e.target.value)
        setSpeed(newSpeed)

        if (audioRef.current) {
            audioRef.current.playbackRate = newSpeed
        }
    }

    // Volume
    const handleVolumeChange = (e) => {
        const newVolume = Number(e.target.value)

        setVolume(newVolume)

        if (audioRef.current) {
            audioRef.current.volume = newVolume
            audioRef.current.muted = false
        }

        setIsMuted(false)
    }

    // Mute / Unmute
    const toggleMute = () => {
        const audio = audioRef.current
        if (!audio) return

        audio.muted = !audio.muted
        setIsMuted(audio.muted)
    }

    // Sync speed and volume
    useEffect(() => {
        const audio = audioRef.current
        if (!audio) return

        audio.playbackRate = speed
        audio.volume = volume
        audio.muted = isMuted
    }, [speed, volume, isMuted])

    // Reset and load new song
    useEffect(() => {
        const audio = audioRef.current
        if (!audio || !song?.songUrl) return

        audio.pause()
        audio.currentTime = 0
        audio.load()

        setCurrentTime(0)
        setDuration(0)
        setIsPlaying(false)
        setSpeed(1)

        if (shouldAutoPlay.current) {
            shouldAutoPlay.current = false

            audio.play().catch(error => {
                console.error('Unable to play next song:', error)
            })
        }

    }, [song?.songUrl])

    // Automatically play next song when current song ends
    const handleEnded = () => {
        const currentIndex = getCurrentIndex()

        if (currentIndex !== -1 && currentIndex < playlist.length - 1) {
            handleNext()
        } else {
            setIsPlaying(false)
        }
    }

    if (!song) return null

    const currentIndex = getCurrentIndex()

    return (
        <div className="player-container">

            <audio
                ref={audioRef}
                src={song.songUrl}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onTimeUpdate={() => setCurrentTime(audioRef.current.currentTime)}
                onLoadedMetadata={() => setDuration(audioRef.current.duration)}
                onDurationChange={() => setDuration(audioRef.current.duration)}
                onEnded={handleEnded}
            />

            {/* Song Information */}
            <div className="player-song-info">

                <img
                    src={song.posterUrl}
                    alt={song.title}
                    className="song-poster"
                />

                <div className="song-details">
                    <h4>{song.title}</h4>
                    <span>{song.mood || 'Moodify'}</span>
                </div>

            </div>

            {/* Player Controls */}
            <div className="player-controls">

                <div className="control-buttons">

                    <button
                        className="skip-btn"
                        onClick={handlePrevious}
                        disabled={currentIndex <= 0}
                        title="Previous song"
                    >
                        |◀
                    </button>

                    <button
                        className="skip-btn"
                        onClick={backward}
                        title="Backward 5 seconds"
                    >
                        -5
                    </button>

                    <button
                        className="play-btn"
                        onClick={togglePlay}
                        title={isPlaying ? 'Pause' : 'Play'}
                    >
                        {isPlaying ? 'Ⅱ' : '▶'}
                    </button>

                    <button
                        className="skip-btn"
                        onClick={forward}
                        title="Forward 5 seconds"
                    >
                        +5
                    </button>

                    <button
                        className="skip-btn"
                        onClick={handleNext}
                        disabled={currentIndex === -1 || currentIndex >= playlist.length - 1}
                        title="Next song"
                    >
                        ▶|
                    </button>

                </div>

                {/* Progress Bar */}
                <div className="progress-container">

                    <span>{formatTime(currentTime)}</span>

                    <input
                        type="range"
                        min="0"
                        max={duration || 0}
                        step="0.1"
                        value={Math.min(currentTime, duration || 0)}
                        onChange={handleSeek}
                        className="progress-bar"
                    />

                    <span>{formatTime(duration)}</span>

                </div>

            </div>

            {/* Extra Controls */}
            <div className="player-extra">

                {/* Playback Speed */}
                <div className="speed-control">
                    <label htmlFor="playback-speed">Speed</label>

                    <select
                        id="playback-speed"
                        value={speed}
                        onChange={handleSpeedChange}
                    >
                        <option value="0.5">0.5x</option>
                        <option value="0.75">0.75x</option>
                        <option value="1">1x</option>
                        <option value="1.25">1.25x</option>
                        <option value="1.5">1.5x</option>
                        <option value="1.75">1.75x</option>
                        <option value="2">2x</option>
                    </select>
                </div>

                {/* Volume */}
                <div className="volume-control">

                    <button
                        onClick={toggleMute}
                        title="Mute / Unmute"
                        aria-label="Mute or unmute"
                    >
                        {isMuted || volume === 0
                            ? '🔇'
                            : volume < 0.5
                                ? '🔉'
                                : '🔊'}
                    </button>

                    <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={volume}
                        onChange={handleVolumeChange}
                        className="volume-slider"
                        aria-label="Volume"
                    />

                </div>

            </div>

        </div>
    )
}

export default Player
