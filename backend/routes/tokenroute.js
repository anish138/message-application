import express from "express";
import refresAccessToken from "../controllers/tokencontroller.js";
import { refreshverify } from "../middleware/jwtverify.js";

const refreshAccessTokenRoute = express.Router()

refreshAccessTokenRoute.post("/refresh-token",refreshverify,refresAccessToken)

export default refreshAccessTokenRoute