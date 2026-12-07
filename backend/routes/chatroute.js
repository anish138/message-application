import express from "express"
import { createChat,getUserChat } from "../controllers/chatcontroller.js";
import { accessverify } from "../middleware/jwtverify.js";


const chatroute = express.Router()

chatroute.post("/chat",accessverify,createChat)

chatroute.get("/chat",accessverify,getUserChat)


export default chatroute;