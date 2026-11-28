import express from "express";
import http from "http";
import { Server } from "socket.io";
import cookieparser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv"
dotenv.config()
import { connectdb } from "./config/db.js";
import authroute from "./routes/authrouter.js";
import userroute from "./routes/usersroute.js";
import refreshAccessTokenRoute from "./routes/tokenroute.js";

const PORT = process.env.PORT || 3000;
    
connectdb()

const app = express();

app.use(cors({origin:true,credentials:true}))
app.use(express.json())
app.use(cookieparser())


app.use("/",authroute);
app.use("/",userroute);
app.use("/",refreshAccessTokenRoute)

const server = http.createServer(app);

const io = new Server(server);




server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});