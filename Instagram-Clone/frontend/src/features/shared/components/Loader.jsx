
import React from 'react'

const Loader = () => {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh'
    }}>
      <style>
        {`
          @keyframes text_713 {
            0% {
              letter-spacing: 1px;
              transform: translateX(0px);
            }
            40% {
              letter-spacing: 2px;
              transform: translateX(26px);
            }
            80% {
              letter-spacing: 1px;
              transform: translateX(32px);
            }
            90% {
              letter-spacing: 2px;
              transform: translateX(0px);
            }
            100% {
              letter-spacing: 1px;
              transform: translateX(0px);
            }
          }

          @keyframes loading_713 {
            0% {
              width: 16px;
              transform: translateX(0px);
            }
            40% {
              width: 100%;
              transform: translateX(0px);
            }
            80% {
              width: 16px;
              transform: translateX(64px);
            }
            90% {
              width: 100%;
              transform: translateX(0px);
            }
            100% {
              width: 16px;
              transform: translateX(0px);
            }
          }

          @keyframes loading2_713 {
            0% {
              transform: translateX(0px);
              width: 16px;
            }
            40% {
              transform: translateX(0%);
              width: 80%;
            }
            80% {
              width: 100%;
              transform: translateX(0px);
            }
            90% {
              width: 80%;
              transform: translateX(15px);
            }
            100% {
              transform: translateX(0px);
              width: 16px;
            }
          }
        `}
      </style>

      <div style={{
        width: '80px',
        height: '50px',
        position: 'relative'
      }}>

        <span style={{
          position: 'absolute',
          top: 0,
          padding: 0,
          margin: 0,
          color: '#f8a2ee',
          animation: 'text_713 3.5s ease both infinite',
          fontSize: '.8rem',
          letterSpacing: '1px'
        }}>
          loading
        </span>

        <span style={{
          backgroundColor: '#ff79fb',
          borderRadius: '50px',
          display: 'block',
          height: '16px',
          width: '16px',
          bottom: 0,
          position: 'absolute',
          transform: 'translateX(64px)',
          animation: 'loading_713 3.5s ease both infinite'
        }}>
          <span style={{
            position: 'absolute',
            content: '""',
            width: '100%',
            height: '100%',
            backgroundColor: '#fec2ff',
            borderRadius: 'inherit',
            animation: 'loading2_713 3.5s ease both infinite'
          }} />
        </span>

      </div>
    </div>
  )
}

export default Loader
