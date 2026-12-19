import { createBrowserRouter } from "react-router";
import Login from "../features/auth/pages/Login";
import Register from "../features/auth/pages/Register";
import { Navigate } from "react-router";

export const router = createBrowserRouter([
    {
        path:'/',
        element:<h1>Dashboard</h1>
    },
    {
        path:'/dashboard',
        element:<Navigate to='/' replace/>
    },
    {
        path:'/login',
        element:<Login/>
    },
    {
        path:'/register',
        element:<Register/>
    }
])

