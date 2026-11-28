import express from "express";
import { Loginuser,Registeruser,logoutuser } from "../controllers/authcontroller.js";

const authroute = express.Router();

authroute.post("/users",Loginuser);

authroute.post("/register",Registeruser);

authroute.post("/logout",logoutuser)

export default authroute;
