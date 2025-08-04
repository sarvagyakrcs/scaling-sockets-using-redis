import { Server } from 'socket.io';
import { pub, sub } from '../lib/redis';

class SocketService {
    private _io : Server;

    constructor() {
        console.log("Initialized Socket Server");
        sub.subscribe("MESSAGES", (err, reply) => {
            if (err) {
                console.error("Error subscribing to MESSAGES channel: ", err);
            }
            console.log("Subscribed to MESSAGES channel");
        })
        this._io = new Server({
            cors: {
                allowedHeaders: ["*"],
                origin: process.env.CLIENT_URL || "http://localhost:3000",
            }
        });
    }

    get io() {
        return this._io;
    }

    public initListners() {
        console.log("Initializing Socket listners");
        const io = this._io;
        io.on("connect", (socket) => {
            console.log(`${socket.id} connected`);
            
            socket.on("event:message", async ({ message } : {message : string}) => {
                console.log(`${socket.id} sent message: ${message}`);
                // publish the message to redis
                await pub.publish("MESSAGES", JSON.stringify({
                    message,
                    sender: socket.id,
                    timestamp: Date.now(),
                }))
            })
        })

        sub.on("message", (channel, message) => {
            if(channel === "MESSAGES") {
                const data = JSON.parse(message);
                io.emit("message", JSON.stringify({
                    message: data.message, 
                    user: data.sender,
                    timestamp: data.timestamp,
                }));
            }
        })
    }
};

export default SocketService;