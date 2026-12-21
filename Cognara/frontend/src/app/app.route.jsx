import { createBrowserRouter } from "react-router";
import Login from "../features/auth/pages/Login";
import Register from "../features/auth/pages/Register";
import { Navigate } from "react-router";
import CheckEmail from "../features/auth/pages/CheckEmail";
import Dashboard from "../features/chat/pages/Dashboard";
import Protected from "../features/auth/components/Protected";

export const router = createBrowserRouter([
    {
        path:'/',
        element:<Protected><Dashboard/></Protected>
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
    },
    {
        path:'/check-email',
        element:<CheckEmail/>
    }
])

