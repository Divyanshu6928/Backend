import { RouterProvider } from "react-router"
import { routes } from "./route"
import './style.scss'

function App() {
 

  return (
    <>
        <RouterProvider router={routes}/>
    </>
  )
}

export default App
