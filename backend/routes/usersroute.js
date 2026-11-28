
import express from "express"
import { getusers,getsingleuser,deleteuser  } from "../controllers/usercontroller.js";
import { refreshverify } from "../middleware/jwtverify.js";

const userroute = express.Router();

userroute.get("/users",refreshverify,getusers);

userroute.get("/users",refreshverify,getsingleuser);

userroute.delete("/users/:id",refreshverify,deleteuser);

export default userroute;


