import { useDispatch } from "react-redux";   // state ki value set krne ke liye
import { register,login,getMe } from "../services/auth.api";
import { setUser,setLoading,setError } from "../auth.slice";

export function useAuth(){
    const dispatch = useDispatch()

    async function handleRegister({name,username,email,password}){
        dispatch(setLoading(true))
        const data = await register({name,username,email,password})
        dispatch(setUser(data.user))
    }
}
