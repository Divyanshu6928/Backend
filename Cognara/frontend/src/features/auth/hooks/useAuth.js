import { useDispatch } from "react-redux";   // state ki value set krne ke liye
import { register,login,getMe } from "../services/auth.api";
import { setUser,setLoading,setError } from "../auth.slice";

function getErrorMessage(err, fallback) {
  const data = err.response?.data;

  return data?.message || data?.errors?.[0]?.msg || fallback;
}

export function useAuth(){
    const dispatch = useDispatch()

    async function handleRegister({name,username,email,password}){
        try{
            dispatch(setLoading(true))
            const data = await register({name,username,email,password})
            return data
        }catch (err) {
            dispatch(setError(getErrorMessage(err, "Registration failed")));
            return null;
        }finally{
            dispatch(setLoading(false))
        }
    }

    async function handleLogin({identifier,password}) {
        try{
            dispatch(setLoading(true))
            const data = await login({identifier,password})
            dispatch(setUser(data.user))
            return data
        }catch (err) {
            dispatch(setError(getErrorMessage(err, "Login failed")));
            return null;
        }finally{
            dispatch(setLoading(false))
        }
    }

    async function handleGetMe(){
        try{
            dispatch(setLoading(true))
            const data = await getMe()
            dispatch(setUser(data.user))
            return data
        }catch (err) {
            // dispatch(setError(err.response?.data?.message || "Failed to fetch user data"))
            return null;
        }finally{
            dispatch(setLoading(false))
        }
    }

    return {
        handleGetMe,
        handleLogin,
        handleRegister
    }
}
 
