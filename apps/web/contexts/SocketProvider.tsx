"use client";
import React, { createContext, useCallback, useEffect } from "react";
import { io } from "socket.io-client";

interface SocketProviderProps {
    children: React.ReactNode;
}

interface SocketContextType {
    sendMessage : (msg: string) => void;
}

const SocketContext = createContext<SocketContextType | null>(null);

const SocketProvider = ({ children }: SocketProviderProps) => {
    const sendMessage : SocketContextType['sendMessage'] = useCallback((msg: string) => {
        console.log("sending message: " + msg);
    }, []);

    useEffect(() => {
        const _socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:8000");

        return () => {
            _socket.disconnect();
        }
    }, [])

    const value : SocketContextType = {
        sendMessage,
    }

    return (
        <SocketContext.Provider value={null}>
            {children}
        </SocketContext.Provider>
    )
}

export default SocketProvider;