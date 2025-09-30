import dotenv from "dotenv";
dotenv.config();   // ✅ load .env before anything else

import express from "express";
import connectDb from "./config/db.js";
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import userRouter from "./routes/user.routes.js";
import postRouter from "./routes/post.routes.js";
import connectionRouter from "./routes/connection.routes.js";
import http from "http";
import { Server } from "socket.io";
import notificationRouter from "./routes/notification.routes.js";

let app = express();
let server = http.createServer(app);

export const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        credentials: true
    }
});

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

let port = process.env.PORT || 5000;

// routes
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/post", postRouter);
app.use("/api/connection", connectionRouter);
app.use("/api/notification", notificationRouter);

export const userSocketMap = new Map();

io.on("connection", (socket) => {
    socket.on("register", (userId) => {
        userSocketMap.set(userId, socket.id);
        console.log(userSocketMap);
    });

    socket.on("disconnect", () => {
        for (let [key, value] of userSocketMap.entries()) {
            if (value === socket.id) {
                userSocketMap.delete(key);
            }
        }
        console.log("User disconnected:", socket.id);
    });
});

server.listen(port, () => {
    console.log("Loaded MongoDB URL:", process.env.MONGODB_URL);  // ✅ should now show real URI
    connectDb();
    console.log("server started");
});
