import { useContext ,useEffect} from "react";
import { AuthContext } from "../auth.context";
import { getMe, logOut, register, login} from "../services/auth.api";


export function useAuth(){
    const context = useContext(AuthContext)
    const {loading,setLoading,user,setUSer} = context

    async function handleRegister({name,username,email,password}){
        setLoading(true)
        const response = await register({name,username,email,password})
        setUSer(response.user)
        setLoading(false)
    }

    async function handleLogin({identifier,password}){
        setLoading(true)
        const response = await login({identifier,password})
        setUSer(response.user)
        setLoading(false)
    }

    async function handlegetMe(){
        setLoading(true)
        const response = await getMe()
        setUSer(response.user)
        setLoading(false)
    }

    async function handleLogout(){
        setLoading(true)
        await logOut()
        setUSer(null)
        setLoading(false)
    }

    useEffect(()=>{
        handlegetMe()
    },[])
    
    return({
        handleRegister,handleLogin,getMe,handleLogout,loading,user
    })

}