import React from 'react'
import './features/shared/style.scss'
import { RouterProvider } from "react-router"
import { router } from "./app.route"
import { AuthProvider } from './features/auth/auth.context'
import { SongContextProvider } from './features/home/song.context'


const App = () => {
  return (
    <div> 
      <AuthProvider>
        <SongContextProvider>
          <RouterProvider router={router}/>
        </SongContextProvider>
      </AuthProvider>
    </div>
  )
}

export default App
