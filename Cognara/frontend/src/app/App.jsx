import { useAuth } from "../features/auth/hooks/useAuth.js"
import { useEffect } from "react"
import { RouterProvider } from "react-router"
import { router } from './app.route.jsx'

function App() {
  const {handleGetMe} = useAuth()

  useEffect(()=>{
    handleGetMe()    
  },[])

  

  return (
    <>
      <RouterProvider router = {router}/>
    </>
  )
}

export default App
