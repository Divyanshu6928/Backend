import { useContext } from "react";
import { AuthContext } from "../auth.context";
import { login, register } from "../services/auth.api";

export const useAuth = () => {
    const context = useContext(AuthContext)

    const {user,setUser,loading,setLoading} = context

    const handleLogin = async(username,password) => {
        setLoading(true)
        const res = await login(username,password)
        console.log(res.user); 
        setUser(res.user)
        setLoading(false)
    }

    const handleRegister = async(name,email,username,password,bio) => {
        setLoading(true)
        const res = await register(name,email,username,password,bio)
        setUser(res.user)
        setLoading(false)
    }

    return{
        user,loading,handleLogin,handleRegister
    }
}