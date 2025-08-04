import { Server } from 'socket.io';

class SocketService {
    private _io : Server;

    constructor() {
        console.log("Initialized Socket Server");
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
            })
        })
    }
};

export default SocketService;