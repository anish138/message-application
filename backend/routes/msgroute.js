import { sendMessage,getMessages } from "../controllers/msgcontroller.js";
import { accessverify } from "../middleware/jwtverify.js";
import express from "express";

const msgroute = express.Router()

msgroute.post("/msg",accessverify,sendMessage)

msgroute.get("/msg/:conversationid",accessverify,getMessages)

export default msgroute