import { sendMessage,getMessages,getallmsg } from "../controllers/msgcontroller.js";
import { accessverify } from "../middleware/jwtverify.js";
import express from "express";

const msgroute = express.Router()

msgroute.post("/msg",accessverify,sendMessage)

msgroute.get("/msg/:conversationid",accessverify,getMessages)

msgroute.get("/msg",accessverify,getallmsg)

export default msgroute