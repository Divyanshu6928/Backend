
import React from 'react'
import '../styles/loader.scss'

const Loader = () => {
    return (
        <div className="loader-container">
            <div className="loader">
                {Array.from({ length: 12 }, (_, index) => (
                    <div
                        key={index}
                        className={`bar${index + 1}`}
                    />
                ))}
            </div>
            <p>Loading...</p>
        </div>
    )
}

export default Loader
