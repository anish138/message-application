import { Server } from "socket.io";

let io;

const onlineUsers = new Map();

const initializeSocket = (server) => {

    io = new Server(server, {
        cors: {
            origin: true,
            credentials: true
        }
    });

    io.on("connection", (socket) => {

        console.log("User Connected :", socket.id);

        socket.on("join", (userId) => {

            onlineUsers.set(userId, socket.id);

            console.log("Online Users :", onlineUsers);

            io.emit("online-users", [...onlineUsers.keys()])

        });

        socket.on("disconnect", () => {

            for (const [userId, socketId] of onlineUsers.entries()) {

                if (socketId === socket.id) {

                    onlineUsers.delete(userId);
                    break;

                }

            }
            io.emit("online-users", [...onlineUsers.keys()])

            console.log("User Disconnected");

        });

    });

};

export { initializeSocket, io, onlineUsers };