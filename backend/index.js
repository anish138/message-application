import express from "express";
import http from "http";

import cookieparser from "cookie-parser";
import cors from "cors";

import dotenv from "dotenv";
dotenv.config();

import { connectdb } from "./config/db.js";

import authroute from "./routes/authrouter.js";
import userroute from "./routes/usersroute.js";
import refreshAccessTokenRoute from "./routes/tokenroute.js";
import chatroute from "./routes/chatroute.js";
import msgroute from "./routes/msgroute.js";

import { initializeSocket } from "./socket/socket.js";

const PORT = process.env.PORT || 3000;

connectdb();

const app = express();

app.use(cors({
  origin: true,
  credentials: true
}));

app.use(express.json());
app.use(cookieparser());
app.use(express.urlencoded({
  extended: true
}));

app.use("/", authroute);
app.use("/", userroute);
app.use("/", refreshAccessTokenRoute);
app.use("/", chatroute);
app.use("/", msgroute);

const server = http.createServer(app);

initializeSocket(server);

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
}); 