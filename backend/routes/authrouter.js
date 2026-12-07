import express from "express";
import { Loginuser,Registeruser,logoutuser } from "../controllers/authcontroller.js";
import { Loginlimit,RegisterLimit } from "../middleware/ratlimitter.js";

const authroute = express.Router();

authroute.post("/login",Loginlimit,Loginuser);

authroute.post("/register",RegisterLimit,Registeruser);

authroute.post("/logout",logoutuser)

export default authroute;
