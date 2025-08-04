"use client";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";

interface SocketProviderProps {
    children: React.ReactNode;
}

interface Message {
    message: string;
    user: string;
    timestamp: Date;
}

interface SocketContextType {
    userId : string;
    sendMessage : (msg: string) => void;
    messages : Message[];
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
    const [messages, setMessages] = useState<Message[]>([]);

    const sendMessage : SocketContextType['sendMessage'] = useCallback((msg: string) => {
        socket?.emit("event:message", { message: msg });
    }, [socket]); 

    const onMessageRec = useCallback((data: string) => {
        const { message, user, timestamp } = JSON.parse(data);
        console.log("Message received: ", message, user, timestamp);
        setMessages((prev) => [...prev, { message, user, timestamp: new Date(timestamp) }]);
    }, []);

    useEffect(() => {
        const _socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:8000");
        _socket.on("message", onMessageRec);
        setSocket(_socket);
        return () => {
            _socket.off("message", onMessageRec);
            _socket.disconnect();
            setSocket(null);
        }
    }, [])

    const value : SocketContextType = {
        userId: socket?.id || "",
        sendMessage,
        messages,
    }

    return (
        <SocketContext.Provider value={value}>
            {children}
        </SocketContext.Provider>
    )
}

export default SocketProvider;