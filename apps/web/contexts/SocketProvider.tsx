"use client";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";

interface SocketProviderProps {
    children: React.ReactNode;
}

interface SocketContextType {
    sendMessage : (msg: string) => void;
}

const SocketContext = createContext<SocketContextType | null>(null);

export const useSocket = () => {
    const context = useContext(SocketContext);
    if (!context) {
        throw new Error("useSocket must be used within a SocketProvider");
    }
    return context;
}

const SocketProvider = ({ children }: SocketProviderProps) => {
    const [socket, setSocket] = useState<Socket | null>(null);
    
    const sendMessage : SocketContextType['sendMessage'] = useCallback((msg: string) => {
        socket?.emit("event:message", { message: msg });
    }, [socket]); 

    useEffect(() => {
        const _socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:8000");
        setSocket(_socket);
        return () => {
            _socket.disconnect();
            setSocket(null);
        }
    }, [])

    const value : SocketContextType = {
        sendMessage,
    }

    return (
        <SocketContext.Provider value={value}>
            {children}
        </SocketContext.Provider>
    )
}

export default SocketProvider;