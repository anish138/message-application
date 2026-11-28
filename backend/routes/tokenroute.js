import express from "express";
import refresAccessToken from "../controllers/tokencontroller.js";

const refreshAccessTokenRoute = express.Router()

refreshAccessTokenRoute.post("/tokne",refresAccessToken)

export default refreshAccessTokenRoute