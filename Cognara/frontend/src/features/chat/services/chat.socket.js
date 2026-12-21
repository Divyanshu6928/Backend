import { io } from "socket.io-client";

export function initializeSocketConnection() {
    const socket = io("https://cognara-3zna.onrender.com/", {
        withCredentials: true,
    });

    socket.on("connect", () => {
        console.log("Connected to Socket.IO server");
    });

    return socket;
}