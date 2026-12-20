import { useEffect } from "react";
import { useChat } from "../hooks/useChat";
import { useSelector } from 'react-redux'

const Dashboard = () => {
    const user = useSelector((state)=>state.auth.user)
    console.log(user);

    useEffect(() => {
        const socket = useChat();
        

        // return () => socket.disconnect();
    }, []);

    return <div>Dashboard</div>;
};

export default Dashboard;