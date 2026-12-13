
import { createBrowserRouter } from 'react-router-dom'
import Login from './features/auth/pages/Login'
import Register from './features/auth/pages/Register'
import App from './App'
import Feed from './features/post/pages/Feed'
import CreatePost from './features/post/pages/CreatePost.jsx'


export const routes = createBrowserRouter([
    // {
    //     path :'/',
    //     element : <main><h1>Welcome to the App</h1></main>
    // },
    {
        path: '/login',
        element: <Login />
    },
    {
        path: '/register',
        element: <Register />
    },
    {
        path:'/',
        element: <Feed/>
    },
    {
        path:'/create-post',
        element: <CreatePost/>
    }
])
