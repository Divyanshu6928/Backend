import { RouterProvider } from "react-router"
import { routes } from "./route"
import './features/shared/global.scss'
import { AuthProvider } from "./features/auth/auth.context"
import { PostContextProvider } from "./features/post/post.context"

function App() {
 

  return (
    <>
      <AuthProvider>
        <PostContextProvider>
          <RouterProvider router={routes}/>
        </PostContextProvider>
      </AuthProvider>  
    </>
  )
}

export default App
