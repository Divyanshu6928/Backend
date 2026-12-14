
import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import { getMe, logOut, register, login } from "../services/auth.api";

export function useAuth() {
    const context = useContext(AuthContext);
    const { loading, setLoading, user, setUser } = context;

    async function handleRegister({ name, username, email, password }) {
        setLoading(true);
        try {
            const response = await register({ name, username, email, password });
            setUser(response.user);
        } finally {
            setLoading(false);
        }
    }

    async function handleLogin({ identifier, password }) {
        setLoading(true);
        try {
            const response = await login({ identifier, password });
            setUser(response.user);
        } finally {
            setLoading(false);
        }
    }

    async function handlegetMe() {
        try {
            const response = await getMe();
            setUser(response.user);
        } catch (error) {
            setUser(null);
            console.log("User not authenticated");
        } finally {
            setLoading(false);
        }
    }

    async function handleLogout() {
        setLoading(true);
        try {
            await logOut();
            setUser(null);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        handlegetMe();
    }, []);

    return {
        handleRegister,
        handleLogin,
        handlegetMe,
        handleLogout,
        loading,
        user
    };
}
